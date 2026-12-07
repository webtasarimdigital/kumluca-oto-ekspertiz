"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { gallery } from "@/lib/site";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (open === null) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [open, close, go]);

  return (
    <>
      <div className="gallery">
        {gallery.map((g, i) => (
          <figure key={g.src} className={`gtile ${g.cls}`} data-reveal>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Fotoğrafı büyüt: ${g.alt}`} data-cursor>
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 50vw, 25vw" />
              <span className="gtile__zoom" aria-hidden="true">+</span>
            </button>
          </figure>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Fotoğraf görüntüleyici" onClick={close}>
          <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
            <Image src={gallery[open].src} alt={gallery[open].alt} fill sizes="92vw" priority />
          </figure>
          <figcaption className="lightbox__cap">
            {gallery[open].alt} <span>{open + 1} / {gallery.length}</span>
          </figcaption>
          <button className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Önceki">‹</button>
          <button className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Sonraki">›</button>
          <button className="lightbox__close" onClick={close} aria-label="Kapat">✕</button>
        </div>
      )}
    </>
  );
}
