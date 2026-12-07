import Image from "next/image";
import { SITE_URL, site, services, steps, reviews, faqs, comparison, featureImage } from "@/lib/site";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import Gauge from "@/components/Gauge";
import Car from "@/components/Car";
import Inspection from "@/components/Inspection";
import Gallery from "@/components/Gallery";
import OpenBadge from "@/components/OpenBadge";
import {
  ArrowIcon, CheckIcon, ClockIcon, CrossIcon, InstagramIcon, Mark, PhoneIcon, PinIcon, ServiceIcon, WhatsAppIcon,
} from "@/components/Icons";

/* ---------- Yapılandırılmış veri (Google zengin sonuçlar + yerel SEO) ---------- */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRepair",
      "@id": `${SITE_URL}/#isletme`,
      name: site.name,
      alternateName: ["Kumluca Oto Ekspertiz", "Dynobil Kumluca Oto Ekspertiz Yetkili Bayi"],
      description:
        "Kumluca'da Dynobil yetkili bayi olarak ikinci el araçlar için dyno motor performans testi, kaporta-boya analizi, alt takım, fren-süspansiyon ve OBD arıza tespiti içeren tarafsız oto ekspertiz hizmeti.",
      url: `${SITE_URL}/`,
      telephone: site.phoneE164,
      image: `${SITE_URL}/og-image.jpg`,
      logo: `${SITE_URL}/icon.svg`,
      priceRange: "₺₺",
      currenciesAccepted: "TRY",
      paymentAccepted: "Nakit, Kredi Kartı",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: "TR",
      },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      hasMap: site.mapsUrl,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "08:00",
          closes: "19:00",
        },
      ],
      areaServed: site.areas.map((a) => ({ "@type": "Place", name: a.replace(" Merkez", "") })),
      brand: { "@type": "Brand", name: "Dynobil" },
      sameAs: [site.instagram, site.dynobilPage],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Oto ekspertiz hizmetleri",
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: `${SITE_URL}/`,
      name: "Kumluca Oto Ekspertiz",
      inLanguage: "tr-TR",
      publisher: { "@id": `${SITE_URL}/#isletme` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const tape = ["Dyno Motor Testi", "Kaporta-Boya Analizi", "Alt Takım Kontrolü", "Fren Testi", "Süspansiyon Testi", "OBD Arıza Tespiti", "Yanal Kayma", "Detaylı Rapor"];

function SplitWord({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="split" aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span key={i} className="char" style={{ ["--ci" as string]: i + offset }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

export default function Home() {
  const tel = `tel:${site.phoneE164}`;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Motion />
      <Nav />

      <main id="top">
        {/* =================== HERO =================== */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__bg" aria-hidden="true">
            <div className="hero__grid" />
            <div className="hero__aura" />
            <div className="hero__aura hero__aura--2" />
            <div className="hero__streaks"><i /><i /><i /><i /><i /></div>
          </div>

          <div className="wrap hero__inner">
            <div className="hero__copy">
              <p className="eyebrow hero__eyebrow">
                <span className="pulse-dot" /> Dynobil Yetkili Bayi · Kumluca / Antalya
              </p>

              <h1 id="hero-title" className="hero__title">
                <span className="sr-only">Kumluca Oto Ekspertiz</span>
                <span className="hero__line"><SplitWord text="Kumluca" /></span>
                <span className="hero__line hero__line--accent"><SplitWord text="Oto" offset={7} /></span>
                <span className="hero__line hero__line--accent"><SplitWord text="Ekspertiz" offset={10} /></span>
              </h1>

              <p className="hero__lead">
                İkinci el araç alırken soru işareti kalmasın. Aracı <strong>liftle kaldırıyor</strong>, <strong>dyno test</strong> cihazıyla
                motor gücünü ölçüyor, kaportadan beyne kadar her şeyi <strong>tarafsız ve belgeli</strong> raporluyoruz.
              </p>

              <div className="btn-row hero__actions">
                <a className="btn btn--primary btn--lg" href={tel} data-magnetic>
                  <PhoneIcon className="i" /> Randevu Al
                </a>
                <a className="btn btn--ghost btn--lg" href={site.whatsapp} target="_blank" rel="noopener" data-magnetic>
                  <WhatsAppIcon className="i" /> WhatsApp&apos;tan Yaz
                </a>
              </div>

              <ul className="hero__proof">
                <li>
                  <b>4,9</b>
                  <span><i className="stars" aria-label="5 üzerinden 4,9">★★★★★</i>Google · {site.rating.count} yorum</span>
                </li>
                <li><b>45<small>dk</small></b><span>Ortalama<br />rapor süresi</span></li>
                <li><b>250<small>+</small></b><span>Dynobil bayisi<br />81 ilde</span></li>
              </ul>
            </div>

            <div className="hero__visual" aria-hidden="true">
              <Gauge />
              <div className="hero__car">
                <Car className="car--hero" />
                <span className="scanline" />
                <span className="chip" style={{ ["--x" as string]: "16%", ["--y" as string]: "8%", ["--cd" as string]: "0s" }}>Boya · 98 µm ✓</span>
                <span className="chip" style={{ ["--x" as string]: "62%", ["--y" as string]: "-6%", ["--cd" as string]: "1.4s" }}>OBD · 0 hata ✓</span>
                <span className="chip" style={{ ["--x" as string]: "70%", ["--y" as string]: "74%", ["--cd" as string]: "2.8s" }}>Fren · %94 ✓</span>
                <span className="chip" style={{ ["--x" as string]: "4%", ["--y" as string]: "74%", ["--cd" as string]: "4.2s" }}>Süspansiyon ✓</span>
              </div>
            </div>
          </div>

          <a href="#ekspertiz" className="hero__scroll" aria-label="Aşağı kaydır">
            <span>Kaydır</span>
            <i />
          </a>
        </section>

        {/* =================== ŞERİT =================== */}
        <div className="tapes" aria-hidden="true">
          <div className="tape tape--a">
            <div className="tape__track">{[...tape, ...tape].map((t, i) => <span key={i}>{t}</span>)}</div>
          </div>
          <div className="tape tape--b">
            <div className="tape__track">{[...tape, ...tape].reverse().map((t, i) => <span key={i}>{t}</span>)}</div>
          </div>
        </div>

        {/* =================== RAKAMLAR =================== */}
        <section className="stats" aria-label="Rakamlarla Dynobil Kumluca">
          <div className="wrap stats__grid">
            {[
              { v: 4.9, dec: 1, suf: "★", t: "Google puanı", s: `${site.rating.count} gerçek müşteri yorumu` },
              { v: 250, suf: "+", t: "Dynobil bayisi", s: "81 ilde aynı standart" },
              { v: 15, suf: " yıl", t: "Marka tecrübesi", s: "Türkiye'nin ilk kurumsal ekspertizi" },
              { v: 6, suf: " gün", t: "Haftada hizmet", s: "Pzt–Cmt 08:00–19:00" },
            ].map((s) => (
              <div className="stat" key={s.t} data-reveal data-spot>
                <b><span data-count={s.v} data-dec={s.dec ?? 0}>0</span>{s.suf}</b>
                <p>{s.t}</p>
                <small>{s.s}</small>
              </div>
            ))}
          </div>
        </section>

        {/* =================== CANLI EKSPERTİZ =================== */}
        <Inspection />

        {/* =================== HİZMETLER =================== */}
        <section className="section" id="hizmetler" aria-labelledby="svc-title">
          <div className="wrap">
            <header className="section-head section-head--split">
              <div>
                <p className="eyebrow" data-reveal><span className="pulse-dot" /> Hizmetlerimiz</p>
                <h2 id="svc-title" className="h2" data-reveal>
                  Kumluca&apos;da aracınızın <em className="grad">A&apos;dan Z&apos;ye</em> ekspertizi
                </h2>
              </div>
              <p className="lead" data-reveal>
                TSE onaylı cihazlar ve deneyimli ekibimizle motor-mekanikten kaporta-boyaya kadar aracın her noktasını test ediyor,
                sonuçları anlaşılır bir raporla size anlatıyoruz.
              </p>
            </header>

            <div className="bento">
              {services.map((s, i) => (
                <article key={s.title} className={`bcard bcard--${i}`} data-reveal data-spot data-tilt>
                  <span className="bcard__no">{String(i + 1).padStart(2, "0")}</span>
                  <div className="bcard__icon"><ServiceIcon name={s.icon} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {i === 0 && (
                    <div className="bcard__viz" aria-hidden="true">
                      {Array.from({ length: 28 }).map((_, k) => (
                        <i key={k} style={{ ["--h" as string]: `${28 + Math.round(60 * Math.sin((k / 27) * Math.PI) ** 1.4)}%`, ["--k" as string]: k }} />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================== KARŞILAŞTIRMA =================== */}
        <section className="section section--alt" aria-labelledby="cmp-title">
          <div className="wrap">
            <header className="section-head section-head--center">
              <p className="eyebrow" data-reveal><span className="pulse-dot" /> Fark nerede?</p>
              <h2 id="cmp-title" className="h2" data-reveal>
                Ekspertizsiz almak <em className="grad">şans</em>, ekspertizle almak <em className="grad">bilgi</em>
              </h2>
            </header>
            <div className="compare">
              <div className="compare__col compare__col--bad" data-reveal>
                <h3><CrossIcon className="i" /> Ekspertizsiz alırsanız</h3>
                <ul>{comparison.without.map((t) => <li key={t}><CrossIcon className="i" />{t}</li>)}</ul>
              </div>
              <div className="compare__vs" aria-hidden="true">VS</div>
              <div className="compare__col compare__col--good" data-reveal data-spot>
                <h3><CheckIcon className="i" /> Dynobil Kumluca ile</h3>
                <ul>{comparison.with.map((t) => <li key={t}><CheckIcon className="i" />{t}</li>)}</ul>
                <a className="btn btn--dark" href={tel} data-magnetic>Randevu al <ArrowIcon className="i" /></a>
              </div>
            </div>
          </div>
        </section>

        {/* =================== SÜREÇ =================== */}
        <section className="section" id="surec" aria-labelledby="proc-title">
          <div className="wrap">
            <header className="section-head">
              <p className="eyebrow" data-reveal><span className="pulse-dot" /> Nasıl çalışıyoruz?</p>
              <h2 id="proc-title" className="h2" data-reveal>4 adımda <em className="grad">güvenli karar</em></h2>
            </header>
            <ol className="timeline">
              {steps.map((s, i) => (
                <li key={s.title} className="tstep" data-reveal>
                  <span className="tstep__no">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =================== NEDEN BİZ + REHBER =================== */}
        <section className="section section--alt" id="neden" aria-labelledby="why-title">
          <div className="wrap why">
            <div className="why__media" data-reveal>
              <div className="why__frame" data-parallax="0.06">
                <Image src={featureImage} alt="Dynobil Kumluca Oto Ekspertiz bayisinde araç ekspertiz alanı" fill sizes="(max-width: 1000px) 92vw, 46vw" />
              </div>
              <div className="why__badge">
                <b>TSE</b>
                <span>Onaylı<br />test cihazları</span>
              </div>
              <div className="why__rating">
                <i className="stars">★★★★★</i>
                <b>4,9 / 5</b>
                <span>{site.rating.count} Google yorumu</span>
              </div>
            </div>
            <div className="why__copy">
              <p className="eyebrow" data-reveal><span className="pulse-dot" /> Neden Dynobil Kumluca?</p>
              <h2 id="why-title" className="h2" data-reveal>Tarafsız, belgeli ve <em className="grad">Kumluca&apos;da</em></h2>
              <p data-reveal>
                Dynobil, Türkiye&apos;nin ilk kurumsal oto ekspertiz markası. Kumluca bayimiz olarak bu standardı Finike, Demre,
                Mavikent ve tüm Batı Antalya&apos;ya taşıyoruz. Alıcıya da satıcıya da aynı mesafedeyiz; işimiz aracın gerçeğini
                ortaya koymak.
              </p>
              <ul className="checks">
                {[
                  "Alıcı ve satıcıyla şeffaf, tarafsız iletişim",
                  "Son teknoloji, TSE onaylı test cihazları",
                  "Yazılı + görsel, anlaşılır ekspertiz raporu",
                  "Dynobil güvencesi — 81 ilde tanınan marka",
                  "Merkezi konum: Ahmet Ali Ağa Bulvarı üzerinde",
                ].map((c) => (
                  <li key={c} data-reveal><CheckIcon className="i" />{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="wrap guide">
            <article className="guide__card" data-reveal>
              <h2 className="h3">Kumluca&apos;da ikinci el araç alırken ekspertiz rehberi</h2>
              <div className="guide__cols">
                <div>
                  <h3>Ekspertiz neden şart?</h3>
                  <p>
                    İkinci el bir aracın ilanda görünen hâli ile gerçek durumu çoğu zaman aynı değildir. Lokal boya, değişen parça,
                    şasi onarımı ya da silinmiş arıza kayıtları dışarıdan fark edilmez. Kumluca oto ekspertiz hizmetimiz, bu
                    belirsizliği cihazlı ölçümlerle ortadan kaldırır ve size satın alma kararınızı verebileceğiniz belgeli bir rapor sunar.
                  </p>
                  <h3>Raporda nelere bakmalısınız?</h3>
                  <p>
                    Önce kaporta-boya şemasına bakın: hangi panelin orijinal, hangisinin boyalı ya da değişen olduğunu görürsünüz.
                    Ardından dyno sonucundaki beygir ve tork değerini fabrika değeriyle karşılaştırın. Fren dengesi, süspansiyon
                    verimi ve OBD arıza kodları ise aracın yakın gelecekte çıkarabileceği masrafları gösterir.
                  </p>
                </div>
                <div>
                  <h3>Ekspertize gelmeden önce</h3>
                  <p>
                    Aracın ruhsatını yanınızda getirin, satıcıyla birlikte gelmeye çalışın ve randevu alarak bekleme süresini sıfırlayın.
                    Ekspertiz ortalama 45 dakika ile 1 saat sürer; bu sürede uzmanımız sorularınızı yanıtlar.
                  </p>
                  <h3>Batı Antalya&apos;nın ekspertiz noktası</h3>
                  <p>
                    Bayimiz Kumluca merkezde, Ahmet Ali Ağa Bulvarı üzerindedir. Finike oto ekspertiz, Demre oto ekspertiz ya da
                    Mavikent&apos;te araç alırken ekspertiz arayanlar için en yakın Dynobil noktasıyız.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* =================== GALERİ =================== */}
        <section className="section" id="galeri" aria-labelledby="gal-title">
          <div className="wrap">
            <header className="section-head section-head--split">
              <div>
                <p className="eyebrow" data-reveal><span className="pulse-dot" /> Galeri</p>
                <h2 id="gal-title" className="h2" data-reveal>Kumluca bayimizden <em className="grad">kareler</em></h2>
              </div>
              <a className="link-arrow" href={site.instagram} target="_blank" rel="noopener" data-reveal>
                <InstagramIcon className="i" /> Instagram&apos;da takip edin <ArrowIcon className="i" />
              </a>
            </header>
            <Gallery />
          </div>
        </section>

        {/* =================== YORUMLAR =================== */}
        <section className="section section--alt" id="yorumlar" aria-labelledby="rev-title">
          <div className="wrap">
            <header className="section-head section-head--split">
              <div>
                <p className="eyebrow" data-reveal><span className="pulse-dot" /> Müşteri yorumları</p>
                <h2 id="rev-title" className="h2" data-reveal>Google&apos;da <em className="grad">4,9 / 5</em></h2>
              </div>
              <a className="link-arrow" href={site.mapsUrl} target="_blank" rel="noopener" data-reveal>
                Tüm {site.rating.count} yorumu Google&apos;da okuyun <ArrowIcon className="i" />
              </a>
            </header>
          </div>
          <div className="reviews" data-reveal>
            <div className="reviews__track">
              {[...reviews, ...reviews, ...reviews, ...reviews].map((r, i) => (
                <blockquote className="review" key={i} aria-hidden={i >= reviews.length}>
                  <i className="stars">★★★★★</i>
                  <p>“{r.text}”</p>
                  <footer>
                    <span className="review__avatar">{r.who[0]}</span>
                    <span><b>{r.who}</b><small>Google yorumu</small></span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* =================== BÖLGELER =================== */}
        <section className="section" id="bolgeler" aria-labelledby="area-title">
          <div className="wrap areas">
            <div>
              <p className="eyebrow" data-reveal><span className="pulse-dot" /> Hizmet bölgelerimiz</p>
              <h2 id="area-title" className="h2" data-reveal>Kumluca ve çevresinin <em className="grad">ekspertiz noktası</em></h2>
              <p className="lead" data-reveal>
                Kumluca merkezdeki bayimize Batı Antalya&apos;nın her yerinden kolayca ulaşabilirsiniz. Araç nerede olursa olsun,
                getirin; aynı gün raporlayalım.
              </p>
            </div>
            <ul className="areas__list">
              {site.areas.map((a, i) => (
                <li key={a} data-reveal className={i === 0 ? "is-main" : ""}>
                  <PinIcon className="i" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* =================== SSS =================== */}
        <section className="section section--alt" id="sss" aria-labelledby="faq-title">
          <div className="wrap faq-wrap">
            <header className="section-head">
              <p className="eyebrow" data-reveal><span className="pulse-dot" /> Sıkça sorulan sorular</p>
              <h2 id="faq-title" className="h2" data-reveal>Kumluca oto ekspertiz hakkında <em className="grad">merak edilenler</em></h2>
              <p className="lead" data-reveal>Cevabını bulamadığınız bir soru mu var? Bir telefon uzağınızdayız.</p>
              <a className="btn btn--primary" href={tel} data-reveal data-magnetic><PhoneIcon className="i" /> {site.phone}</a>
            </header>
            <div className="faq">
              {faqs.map((f, i) => (
                <details key={f.q} data-reveal open={i === 0}>
                  <summary>
                    <span className="faq__no">{String(i + 1).padStart(2, "0")}</span>
                    {f.q}
                    <i aria-hidden="true" />
                  </summary>
                  <div className="faq__a"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* =================== CTA BANDI =================== */}
        <section className="cta" aria-label="Randevu çağrısı">
          <div className="cta__bg" aria-hidden="true"><Mark className="cta__mark" /></div>
          <div className="wrap cta__inner">
            <h2 className="cta__title" data-reveal>
              Almadan önce,<br />Dynobil&apos;e uğrayın.
            </h2>
            <div className="cta__side" data-reveal>
              <p>Randevunuzu şimdi alın, aracı getirin, ortalama 45 dakikada raporunuz elinizde olsun.</p>
              <div className="btn-row">
                <a className="btn btn--dark btn--lg" href={tel} data-magnetic><PhoneIcon className="i" /> {site.phone}</a>
                <a className="btn btn--outline-dark btn--lg" href={site.whatsapp} target="_blank" rel="noopener" data-magnetic>
                  <WhatsAppIcon className="i" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =================== İLETİŞİM =================== */}
        <section className="section" id="iletisim" aria-labelledby="contact-title">
          <div className="wrap contact">
            <div className="contact__info">
              <p className="eyebrow" data-reveal><span className="pulse-dot" /> İletişim &amp; yol tarifi</p>
              <h2 id="contact-title" className="h2" data-reveal>Kumluca merkezde, <em className="grad">bulvar üzerinde</em></h2>
              <address className="contact__list">
                <a className="citem" href={site.directionsUrl} target="_blank" rel="noopener" data-reveal data-spot>
                  <PinIcon className="citem__i" />
                  <span><b>Adres</b>{site.address.street}<br />{site.address.postalCode} {site.address.locality} / {site.address.region}</span>
                  <ArrowIcon className="citem__go" />
                </a>
                <a className="citem" href={tel} data-reveal data-spot>
                  <PhoneIcon className="citem__i" />
                  <span><b>Telefon</b>{site.phone}</span>
                  <ArrowIcon className="citem__go" />
                </a>
                <a className="citem" href={site.whatsapp} target="_blank" rel="noopener" data-reveal data-spot>
                  <WhatsAppIcon className="citem__i" />
                  <span><b>WhatsApp</b>Hızlı randevu için yazın</span>
                  <ArrowIcon className="citem__go" />
                </a>
                <div className="citem" data-reveal>
                  <ClockIcon className="citem__i" />
                  <span><b>Çalışma saatleri</b>{site.hours}<br />Pazar: Kapalı<OpenBadge /></span>
                </div>
              </address>
            </div>
            <div className="contact__map" data-reveal>
              <iframe
                title="Dynobil Kumluca Oto Ekspertiz harita konumu"
                src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&hl=tr&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a className="btn btn--primary contact__dir" href={site.directionsUrl} target="_blank" rel="noopener">
                Yol tarifi al <ArrowIcon className="i" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* =================== FOOTER =================== */}
      <footer className="footer">
        <div className="wrap footer__top">
          <div className="footer__brand">
            <a href="#top" className="brand">
              <Mark className="brand__mark" />
              <span className="brand__text"><b>DYNOBİL</b><small>Kumluca Oto Ekspertiz</small></span>
            </a>
            <p>Kumluca oto ekspertiz hizmetinde Dynobil yetkili bayi. İkinci el araç alım-satımında tarafsız, cihazlı ve raporlu kontrol.</p>
          </div>
          <nav aria-label="Alt menü">
            <h3>Sayfa</h3>
            <ul>
              <li><a href="#ekspertiz">Canlı ekspertiz</a></li>
              <li><a href="#hizmetler">Hizmetler</a></li>
              <li><a href="#surec">Süreç</a></li>
              <li><a href="#galeri">Galeri</a></li>
              <li><a href="#sss">SSS</a></li>
            </ul>
          </nav>
          <div>
            <h3>Hizmetler</h3>
            <ul>{services.slice(0, 5).map((s) => <li key={s.title}>{s.title}</li>)}</ul>
          </div>
          <div>
            <h3>İletişim</h3>
            <ul>
              <li><a href={tel}>{site.phone}</a></li>
              <li>{site.address.street}<br />{site.address.locality} / {site.address.region}</li>
              <li>Pzt–Cmt 08:00–19:00</li>
              <li><a href={site.instagram} target="_blank" rel="noopener">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__giant" aria-hidden="true">KUMLUCA</div>
        <div className="wrap footer__bottom">
          <small>© {new Date().getFullYear()} Dynobil Kumluca Oto Ekspertiz · Kumluca / Antalya</small>
          <small>Dynobil markası Dynobil Oto Ekspertiz&apos;e aittir; bu site Kumluca yetkili bayisine aittir.</small>
        </div>
      </footer>

      {/* =================== HIZLI İLETİŞİM =================== */}
      <div className="fab">
        <a href={site.whatsapp} className="fab__btn fab__wa" target="_blank" rel="noopener" aria-label="WhatsApp ile yazın">
          <WhatsAppIcon />
        </a>
        <a href={tel} className="fab__btn fab__call" aria-label="Hemen arayın">
          <PhoneIcon />
        </a>
      </div>
    </>
  );
}
