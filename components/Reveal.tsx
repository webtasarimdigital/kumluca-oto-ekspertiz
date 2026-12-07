"use client";

import { useEffect } from "react";

/**
 * Ölçülü kurumsal hareket katmanı:
 * - [data-reveal]: görünür olunca hafifçe yukarı kayarak belirir (sıralı gecikme)
 * - [data-reveal="image"]: fotoğraf perdesi açılır
 * - [data-count]: sayaçlar
 * Hareket azaltma tercihinde hepsi anında görünür.
 */
export default function Reveal() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    requestAnimationFrame(() => root.classList.add("is-ready"));

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    els.forEach((el) => {
      if (el.style.getPropertyValue("--d")) return;
      const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.hasAttribute("data-reveal"));
      el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 6) * 90}ms`);
    });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));

    const counter = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          counter.unobserve(el);
          const to = parseFloat(el.dataset.count || "0");
          const dec = Number(el.dataset.dec || 0);
          const fmt = (v: number) => v.toFixed(dec).replace(".", ",");
          if (reduce) return void (el.textContent = fmt(to));
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - t0) / 1600, 1);
            el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }),
      { threshold: 0.6 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));

    return () => {
      io.disconnect();
      counter.disconnect();
    };
  }, []);

  return null;
}
