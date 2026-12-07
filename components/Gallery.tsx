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
    };
  }, [open, close, go]);

  const cur = open !== null ? gallery[open] : null;

  return (
    <>
      <div className="masonry">
        {gallery.map((p, i) => (
          <figure key={p.src} className="masonry__item" data-reveal>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Fotoğrafı büyüt: ${p.alt}`}>
              <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw" />
              <span className="masonry__cap">{p.alt}</span>
            </button>
          </figure>
        ))}
      </div>

      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Fotoğraf görüntüleyici" onClick={close}>
          <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()}>
            <Image src={cur.src} alt={cur.alt} fill sizes="90vw" priority />
          </figure>
          <p className="lightbox__cap">{cur.alt} <span>{(open ?? 0) + 1} / {gallery.length}</span></p>
          <button className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Önceki fotoğraf">‹</button>
          <button className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Sonraki fotoğraf">›</button>
          <button className="lightbox__close" onClick={close} aria-label="Kapat">✕</button>
        </div>
      )}
    </>
  );
}
