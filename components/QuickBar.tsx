"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

const UpIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

/**
 * Mobil: altta "Yol Tarifi | (↑) | Ara" çubuğu, ortada yuvarlak yukarı çık butonu.
 * Masaüstü: sayfa aşağı inince sağ altta yuvarlak yukarı çık + WhatsApp.
 * Kaydırma dinleyicisi yerine IntersectionObserver kullanılır (takılma yapmaz).
 */
export default function QuickBar() {
  const [away, setAway] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting), { rootMargin: "-120px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const toTop = () => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <nav className="mbar" aria-label="Hızlı iletişim">
        <a href={site.directionsUrl} target="_blank" rel="noopener" className="mbar__btn">
          <PinIcon className="i" /> Yol Tarifi
        </a>
        <button type="button" className={`mbar__top${away ? " is-on" : ""}`} onClick={toTop} aria-label="Sayfanın başına dön">
          <UpIcon />
        </button>
        <a href={`tel:${site.phoneE164}`} className="mbar__btn mbar__btn--call">
          <PhoneIcon className="i" /> Hemen Ara
        </a>
      </nav>

      <div className="dfloat">
        <button type="button" className={`dfloat__top${away ? " is-on" : ""}`} onClick={toTop} aria-label="Sayfanın başına dön" tabIndex={away ? 0 : -1}>
          <UpIcon />
        </button>
        <a className="dfloat__wa" href={site.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp ile yazın">
          <WhatsAppIcon />
        </a>
      </div>
    </>
  );
}
