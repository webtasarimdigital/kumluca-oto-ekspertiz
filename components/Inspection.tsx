"use client";

import { useEffect, useRef, useState } from "react";
import { inspection } from "@/lib/site";
import Car from "./Car";

/** Kaydırdıkça ilerleyen canlı ekspertiz: solda sabit araç, sağda kontrol adımları */
export default function Inspection() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>("[data-step]") ?? []);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))),
      { rootMargin: "-48% 0px -48% 0px" }
    );
    items.forEach((el) => io.observe(el));

    const onScroll = () => {
      const el = listRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = (innerHeight * 0.5 - r.top) / r.height;
      setProgress(Math.min(Math.max(p, 0), 1));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, []);

  const cur = inspection[active];

  return (
    <section className="inspect" id="ekspertiz" aria-labelledby="inspect-title">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow" data-reveal><span className="pulse-dot" /> Canlı ekspertiz</p>
          <h2 id="inspect-title" className="h2" data-reveal>
            Aracınız bizde <em className="grad">6 kritik noktadan</em> geçer
          </h2>
          <p className="lead" data-reveal>Kaydırın, ekspertiz hattımızda aracın nasıl incelendiğini adım adım görün.</p>
        </header>

        <div className="inspect__grid">
          <div className="inspect__stage">
            <div className="inspect__panel" data-spot>
              <div className="inspect__hud">
                <span className="hud__tag">TARAMA</span>
                <span className="hud__val">{String(Math.round(progress * 100)).padStart(3, "0")}%</span>
                <span className="hud__bar"><i style={{ transform: `scaleX(${progress})` }} /></span>
              </div>

              <div className="inspect__car">
                <Car className="car--inspect" />
                <span className="inspect__beam" style={{ left: `${cur.x}%` }} aria-hidden="true" />
                {inspection.map((p, i) => (
                  <span
                    key={p.key}
                    className={`hotspot${i === active ? " is-active" : ""}${i < active ? " is-done" : ""}`}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    aria-hidden="true"
                  >
                    <i />
                    <b>{p.label}</b>
                  </span>
                ))}
              </div>

              <div className="inspect__readout" aria-live="polite">
                <span className="readout__k">{String(active + 1).padStart(2, "0")} / 0{inspection.length}</span>
                <span className="readout__v" key={cur.key}>{cur.label}</span>
                <span className="readout__m">{cur.metric}</span>
              </div>

              <ul className="inspect__checklist" aria-hidden="true">
                {inspection.map((p, i) => (
                  <li key={p.key} className={i < active ? "done" : i === active ? "now" : ""}>
                    <span />
                    {p.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ol className="inspect__steps" ref={listRef}>
            {inspection.map((p, i) => (
              <li key={p.key} data-step={i} className={`istep${i === active ? " is-active" : ""}`}>
                <span className="istep__no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="istep__tag">{p.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
