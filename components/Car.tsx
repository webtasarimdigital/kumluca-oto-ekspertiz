/** Yandan sedan çizimi (ön taraf sağda). viewBox 600x200 — kontrol noktaları bu oranlara göre konumlanır. */
export default function Car({ className = "" }: { className?: string }) {
  return (
    <svg className={`car ${className}`} viewBox="0 0 600 200" aria-hidden="true">
      <defs>
        <linearGradient id="carFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,.07)" />
          <stop offset="1" stopColor="rgba(255,255,255,.01)" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(246,130,32,.22)" />
          <stop offset="1" stopColor="rgba(246,130,32,.04)" />
        </linearGradient>
      </defs>
      <ellipse className="car__shadow" cx="304" cy="192" rx="270" ry="7" />
      <path
        className="car__body"
        d="M48 154 L40 150 L36 128 C36 112 46 104 64 100 L118 92 C150 70 190 52 238 46 C290 40 352 42 392 58 L452 88 C500 94 540 100 556 112 C566 120 568 132 566 146 L560 154 L512 154 A48 48 0 0 0 418 154 L190 154 A48 48 0 0 0 96 154 Z"
      />
      <path className="car__glass" d="M146 92 C176 72 206 60 244 56 L248 92 Z" />
      <path className="car__glass" d="M262 55 C310 50 354 54 382 66 L420 92 L262 92 Z" />
      <path className="car__line" d="M118 97 L454 93 M255 96 L255 150 M372 95 L374 150" />
      <path className="car__line car__line--soft" d="M70 124 L560 124" />
      <rect className="car__handle" x="268" y="104" width="18" height="4" rx="2" />
      <rect className="car__handle" x="384" y="103" width="18" height="4" rx="2" />
      <path className="car__light car__light--front" d="M536 104 L562 116 L546 120 Z" />
      <path className="car__light car__light--rear" d="M38 110 L62 102 L60 118 Z" />
      {[143, 465].map((cx) => (
        <g key={cx} className="car__wheel">
          <circle cx={cx} cy="154" r="38" className="car__tyre" />
          <circle cx={cx} cy="154" r="25" className="car__rim" />
          <g className="car__spokes" style={{ transformOrigin: `${cx}px 154px` }}>
            {[0, 72, 144, 216, 288].map((a) => (
              <line key={a} x1={cx} y1="154" x2={cx + 22 * Math.cos((a * Math.PI) / 180)} y2={154 + 22 * Math.sin((a * Math.PI) / 180)} />
            ))}
          </g>
          <circle cx={cx} cy="154" r="6" className="car__hub" />
        </g>
      ))}
    </svg>
  );
}
