import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "Sayfa bulunamadı", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="nf">
      <p className="kicker">Hata 404</p>
      <h1>Aradığınız sayfa bulunamadı</h1>
      <p>Sayfa taşınmış ya da kaldırılmış olabilir. Ana sayfaya dönebilir veya bizi arayabilirsiniz.</p>
      <div className="btn-row" style={{ justifyContent: "center" }}>
        <Link className="btn btn--primary" href="/">Ana sayfaya dön</Link>
        <a className="btn btn--outline" href={`tel:${site.phoneE164}`}>{site.phone}</a>
      </div>
    </main>
  );
}
