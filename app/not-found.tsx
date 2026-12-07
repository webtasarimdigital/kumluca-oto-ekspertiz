import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "Sayfa bulunamadı", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="nf">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__aura" />
      </div>
      <p className="eyebrow"><span className="pulse-dot" /> Hata 404</p>
      <h1 className="nf__title">
        Bu sayfa <em className="grad">ekspertizden geçemedi</em>
      </h1>
      <p className="nf__text">Aradığınız sayfa bulunamadı. Ana sayfaya dönebilir ya da bizi arayabilirsiniz.</p>
      <div className="btn-row">
        <Link className="btn btn--primary" href="/">Ana sayfaya dön</Link>
        <a className="btn btn--ghost" href={`tel:${site.phoneE164}`}>{site.phone}</a>
      </div>
    </main>
  );
}
