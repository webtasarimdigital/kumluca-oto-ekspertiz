"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Sayfa geneli hareket katmanı:
 * - Lenis ile yumuşak kaydırma (hareket azaltma tercihinde kapalı)
 * - [data-reveal] öğeleri görünür olunca belirir (otomatik sıralı gecikme)
 * - [data-count] sayaçları
 * - [data-magnetic] butonlar, [data-spot] ışık takibi, [data-tilt] 3B eğim
 * - [data-parallax] paralaks, üstte kaydırma ilerleme çubuğu, özel imleç
 */
export default function Motion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const root = document.documentElement;
    const cleanups: Array<() => void> = [];

    requestAnimationFrame(() => root.classList.add("is-ready"));

    /* ---------- Yumuşak kaydırma ---------- */
    let lenis: Lenis | null = null;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -80 } });
      let raf = 0;
      const loop = (t: number) => {
        lenis!.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        lenis?.destroy();
      });
    }

    /* ---------- Belirme ---------- */
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          reveal.unobserve(e.target);
        }),
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (!el.style.getPropertyValue("--d")) {
        const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.hasAttribute("data-reveal"));
        el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 8) * 70}ms`);
      }
      reveal.observe(el);
    });
    cleanups.push(() => reveal.disconnect());

    /* ---------- Sayaçlar ---------- */
    const counter = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const to = parseFloat(el.dataset.count || "0");
          const dec = Number(el.dataset.dec || 0);
          const fmt = (v: number) => v.toFixed(dec).replace(".", ",");
          counter.unobserve(el);
          if (reduce) return void (el.textContent = fmt(to));
          const t0 = performance.now();
          const dur = 2000;
          const tick = (t: number) => {
            const p = Math.min((t - t0) / dur, 1);
            el.textContent = fmt(to * (1 - Math.pow(1 - p, 4)));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }),
      { threshold: 0.5 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));
    cleanups.push(() => counter.disconnect());

    /* ---------- Kaydırmaya bağlı efektler ---------- */
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = root.scrollHeight - innerHeight;
        root.style.setProperty("--scroll", String(max > 0 ? scrollY / max : 0));
        if (!reduce)
          parallax.forEach((el) => {
            const r = el.getBoundingClientRect();
            const s = Number(el.dataset.parallax || 0.1);
            el.style.setProperty("--py", `${((r.top + r.height / 2 - innerHeight / 2) * -s).toFixed(1)}px`);
          });
        ticking = false;
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => removeEventListener("scroll", onScroll));

    /* ---------- Fare etkileşimleri (yalnızca masaüstü) ---------- */
    if (fine && !reduce) {
      root.classList.add("has-cursor");
      const dot = document.querySelector<HTMLElement>(".cursor__dot");
      const ring = document.querySelector<HTMLElement>(".cursor__ring");
      let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf = 0;
      const move = (e: PointerEvent) => {
        mx = e.clientX;
        my = e.clientY;
        root.classList.add("cursor-on");
        if (dot) dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
        const t = e.target as HTMLElement;
        root.classList.toggle("cursor-hover", !!t.closest("a,button,summary,[data-cursor]"));
      };
      const follow = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        if (ring) ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
        raf = requestAnimationFrame(follow);
      };
      raf = requestAnimationFrame(follow);
      addEventListener("pointermove", move, { passive: true });
      const out = () => root.classList.remove("cursor-on");
      document.addEventListener("pointerleave", out);
      cleanups.push(() => document.removeEventListener("pointerleave", out));
      cleanups.push(() => {
        removeEventListener("pointermove", move);
        cancelAnimationFrame(raf);
        root.classList.remove("has-cursor", "cursor-on");
      });

      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((b) => {
        const mv = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.32}px)`;
        };
        const lv = () => (b.style.transform = "");
        b.addEventListener("pointermove", mv);
        b.addEventListener("pointerleave", lv);
        cleanups.push(() => {
          b.removeEventListener("pointermove", mv);
          b.removeEventListener("pointerleave", lv);
        });
      });

      document.querySelectorAll<HTMLElement>("[data-spot]").forEach((c) => {
        const tilt = c.hasAttribute("data-tilt");
        const mv = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          c.style.setProperty("--mx", `${x * 100}%`);
          c.style.setProperty("--my", `${y * 100}%`);
          if (tilt) c.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg)`;
        };
        const lv = () => tilt && (c.style.transform = "");
        c.addEventListener("pointermove", mv);
        c.addEventListener("pointerleave", lv);
        cleanups.push(() => {
          c.removeEventListener("pointermove", mv);
          c.removeEventListener("pointerleave", lv);
        });
      });
    }

    return () => cleanups.forEach((f) => f());
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor" aria-hidden="true">
        <span className="cursor__ring" />
        <span className="cursor__dot" />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
