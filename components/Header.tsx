"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ClockIcon, InstagramIcon, Mark, PhoneIcon, PinIcon } from "./Icons";

const links = [
  { href: "#kurumsal", label: "Kurumsal" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#surec", label: "Süreç" },
  { href: "#galeri", label: "Galeri" },
  { href: "#sss", label: "S.S.S." },
  { href: "#iletisim", label: "İletişim" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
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
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar__inner">
          <span><PinIcon className="i" /> {site.address.street}, {site.address.locality} / {site.address.region}</span>
          <span className="topbar__right">
            <span><ClockIcon className="i" /> {site.hours}</span>
            <a href={`tel:${site.phoneE164}`}><PhoneIcon className="i" /> {site.phone}</a>
            <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram"><InstagramIcon className="i" /></a>
          </span>
        </div>
      </div>

      <header className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="wrap header__inner">
          <a href="#top" className="brand" aria-label={`${site.name} — ana sayfa`} onClick={() => setOpen(false)}>
            <span className="brand__mark"><Mark /></span>
            <span className="brand__text">
              <b>DYNOBİL</b>
              <small>Kumluca Oto Ekspertiz</small>
            </span>
          </a>

          <nav className="menu" aria-label="Ana menü">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={active === l.href ? "is-active" : ""} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a className="btn btn--primary menu__cta-mobile" href={`tel:${site.phoneE164}`}>
              <PhoneIcon className="i" /> {site.phone}
            </a>
          </nav>

          <div className="header__actions">
            <a className="header__phone" href={`tel:${site.phoneE164}`}>
              <span className="header__phone-icon"><PhoneIcon className="i" /></span>
              <span><small>{site.contactName} · Randevu</small><b>{site.phone}</b></span>
            </a>
            <a className="btn btn--primary btn--sm" href={site.whatsapp} target="_blank" rel="noopener">Randevu Al</a>
          </div>

          <button className="burger" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}
