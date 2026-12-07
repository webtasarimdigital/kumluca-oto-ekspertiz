"use client";

import { useEffect, useRef, useState } from "react";

const R = 124;
const C = 2 * Math.PI * R; // çevre
const SWEEP = C * 0.75; // 270°
const MAX = 320;

/** Ekrana çizilen dyno göstergesi: gerçek bir dyno çekişi gibi devir alıp güç değerini gösterir */
export default function Gauge() {
  const [hp, setHp] = useState(0);
  const [target, setTarget] = useState(0);
  const valRef = useRef(0);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setTarget(186);
      setHp(186);
      return;
    }
    const seq = [186, 238, 164, 212, 251, 197];
    let i = 0;
    const start = setTimeout(() => setTarget(seq[0]), 650);
    const iv = setInterval(() => setTarget(seq[++i % seq.length]), 3800);
    return () => {
      clearTimeout(start);
      clearInterval(iv);
    };
  }, []);

  useEffect(() => {
    const from = valRef.current;
    const t0 = performance.now();
    const dur = 2200;
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const v = Math.round(from + (target - from) * e);
      valRef.current = v;
      setHp(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  const frac = target / MAX;
  const ticks = Array.from({ length: 33 }, (_, i) => {
    const a = ((135 + i * (270 / 32)) * Math.PI) / 180;
    const major = i % 4 === 0;
    const r1 = major ? 96 : 104;
    const r2 = 111;
    return { x1: 160 + r1 * Math.cos(a), y1: 160 + r1 * Math.sin(a), x2: 160 + r2 * Math.cos(a), y2: 160 + r2 * Math.sin(a), major, label: major && i > 0 && i < 32 ? (i / 32) * MAX : null, lx: 160 + 82 * Math.cos(a), ly: 160 + 82 * Math.sin(a) };
  });

  return (
    <div className="gauge" role="img" aria-label="Dyno test göstergesi: motor gücü ölçümü">
      <svg viewBox="0 0 320 320" className="gauge__svg">
        <defs>
          <linearGradient id="gArc" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#ffc14d" />
            <stop offset=".55" stopColor="#f68220" />
            <stop offset="1" stopColor="#ff4d1a" />
          </linearGradient>
          <radialGradient id="gFace" cx=".5" cy=".5" r=".5">
            <stop offset=".55" stopColor="rgba(246,130,32,0)" />
            <stop offset="1" stopColor="rgba(246,130,32,.10)" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="160" r="150" fill="url(#gFace)" />
        <circle cx="160" cy="160" r="150" className="gauge__ring" />
        <circle cx="160" cy="160" r={R} className="gauge__track" strokeDasharray={`${SWEEP} ${C}`} />
        <circle cx="160" cy="160" r={R} className="gauge__arc" stroke="url(#gArc)" strokeDasharray={`${SWEEP * frac} ${C}`} />
        <circle cx="160" cy="160" r={R} className="gauge__redline" strokeDasharray={`0 ${SWEEP * 0.86} ${SWEEP * 0.14} ${C}`} />
        <g>
          {ticks.map((t, i) => (
            <g key={i}>
              <line x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} className={t.major ? "tk tk--major" : "tk"} />
              {t.label !== null && (
                <text x={t.lx} y={t.ly} className="tk__label" textAnchor="middle" dominantBaseline="middle">
                  {Math.round(t.label)}
                </text>
              )}
            </g>
          ))}
        </g>
        <g className="gauge__needle" style={{ transform: `rotate(${-135 + 270 * frac}deg)` }}>
          <path d="M160 172 L156 160 L160 52 L164 160 Z" />
          <circle cx="160" cy="160" r="11" />
          <circle cx="160" cy="160" r="4" className="hub" />
        </g>
      </svg>
      <div className="gauge__readout">
        <span className="gauge__value">{hp}</span>
        <span className="gauge__unit">HP · DYNO TEST</span>
      </div>
    </div>
  );
}
