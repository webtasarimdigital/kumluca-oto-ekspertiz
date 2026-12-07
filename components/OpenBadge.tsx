"use client";

import { useEffect, useState } from "react";

/** Türkiye saatine göre "Şu an açık / kapalı" rozeti (Pzt–Cmt 08:00–19:00) */
export default function OpenBadge() {
  const [state, setState] = useState<null | { open: boolean; note: string }>(null);

  useEffect(() => {
    const calc = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      const wd = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
      const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
      const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
      const mins = h * 60 + m;
      const workday = wd !== "Sun";
      const open = workday && mins >= 480 && mins < 1140;
      let note = "";
      if (open) note = `19:00'a kadar açık`;
      else if (workday && mins < 480) note = "Bugün 08:00'de açılıyor";
      else if (wd === "Sat" || wd === "Sun") note = "Pazartesi 08:00'de açılıyor";
      else note = "Yarın 08:00'de açılıyor";
      setState({ open, note });
    };
    calc();
    const iv = setInterval(calc, 60_000);
    return () => clearInterval(iv);
  }, []);

  if (!state) return <span className="open-badge" aria-hidden="true">&nbsp;</span>;
  return (
    <span className={`open-badge ${state.open ? "is-open" : "is-closed"}`}>
      <i /> {state.open ? "Şu an açık" : "Şu an kapalı"} · {state.note}
    </span>
  );
}
