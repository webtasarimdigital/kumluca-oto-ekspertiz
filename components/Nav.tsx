"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Mark, PhoneIcon } from "./Icons";

const links = [
  { href: "#ekspertiz", label: "Ekspertiz" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#surec", label: "Süreç" },
  { href: "#galeri", label: "Galeri" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#sss", label: "SSS" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 24);
      setHidden(y > 500 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => {
      removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open]);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${hidden && !open ? " is-hidden" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="brand" aria-label="Dynobil Kumluca Oto Ekspertiz — sayfa başı" onClick={() => setOpen(false)}>
          <Mark className="brand__mark" />
          <span className="brand__text">
            <b>DYNOBİL</b>
            <small>Kumluca Oto Ekspertiz</small>
          </span>
        </a>

        <nav className="nav__links" aria-label="Ana menü">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className={active === l.href ? "is-active" : ""} style={{ ["--i" as string]: i }} onClick={() => setOpen(false)}>
              <span className="nav__num">0{i + 1}</span>
              {l.label}
            </a>
          ))}
          <div className="nav__mobile-foot">
            <a href={`tel:${site.phoneE164}`}>{site.phone}</a>
            <span>{site.hours}</span>
          </div>
        </nav>

        <a className="btn btn--primary btn--sm nav__cta" href={`tel:${site.phoneE164}`} data-magnetic>
          <PhoneIcon className="i" />
          <span>{site.phone}</span>
        </a>

        <button className="burger" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
