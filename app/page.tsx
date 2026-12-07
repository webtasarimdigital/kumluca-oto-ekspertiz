import Image from "next/image";
import {
  SITE_URL, site, photos, services, extras, steps, values, comparison, reviews, faqs,
} from "@/lib/site";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import OpenBadge from "@/components/OpenBadge";
import {
  ArrowIcon, AwardIcon, CheckIcon, ClockIcon, CrossIcon, DocIcon, DropIcon, GaugeIcon, GlobeIcon,
  InstagramIcon, Mark, PhoneIcon, PinIcon, ShieldIcon, StarIcon, TimerIcon, UvIcon, WhatsAppIcon,
} from "@/components/Icons";

/* ---------- Yapılandırılmış veri (yerel SEO + zengin sonuçlar) ---------- */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRepair",
      "@id": `${SITE_URL}/#isletme`,
      name: site.name,
      alternateName: ["Kumluca Oto Ekspertiz", "Dynobil Kumluca Oto Ekspertiz Yetkili Bayi"],
      description:
        "Kumluca'da Dynobil yetkili bayi olarak ikinci el araçlar için dinamometre performans testi, kaporta-boya, beyin (OBD), fren, süspansiyon, yanal kayma ve alt takım kontrolü içeren tarafsız oto ekspertiz hizmeti.",
      url: `${SITE_URL}/`,
      telephone: site.phoneE164,
      image: [`${SITE_URL}/og-image.jpg`, photos.building.src, photos.hall.src, photos.storefront.src],
      logo: `${SITE_URL}/icon.svg`,
      priceRange: "₺₺",
      currenciesAccepted: "TRY",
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
        itemListElement: [...services, ...extras].map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
      },
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: `${SITE_URL}/`, name: "Kumluca Oto Ekspertiz", inLanguage: "tr-TR", publisher: { "@id": `${SITE_URL}/#isletme` } },
    { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const extraIcons = [UvIcon, DropIcon, GlobeIcon];
const valueIcons = [ShieldIcon, GaugeIcon, AwardIcon];

function SectionHead({ kicker, title, lead, center = false, id }: { kicker: string; title: React.ReactNode; lead?: string; center?: boolean; id: string }) {
  return (
    <header className={`shead${center ? " shead--center" : ""}`}>
      <p className="kicker" data-reveal>{kicker}</p>
      <h2 id={id} className="shead__title" data-reveal>{title}</h2>
      {lead && <p className="shead__lead" data-reveal>{lead}</p>}
    </header>
  );
}

export default function Home() {
  const tel = `tel:${site.phoneE164}`;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Reveal />
      <Header />

      <main id="top">
        {/* ================= HERO ================= */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="hero__badge">
                <span className="hero__badge-dot" /> Dynobil Yetkili Bayi · Kumluca / Antalya
              </p>
              <h1 id="hero-title" className="hero__title">
                Kumluca Oto Ekspertiz
                <span>İkinci el araçta tarafsız, cihazlı ve belgeli kontrol.</span>
              </h1>
              <p className="hero__lead">
                Dynobil Kumluca olarak aracınızı dinamometre, fren-süspansiyon test hattı, boya ölçüm ve beyin okuma
                cihazlarıyla inceliyor; sonuçları anlaşılır bir raporla alıcıya ve satıcıya tarafsızca sunuyoruz.
              </p>
              <div className="btn-row hero__actions">
                <a className="btn btn--primary btn--lg" href={tel}><PhoneIcon className="i" /> Randevu Al: {site.phone}</a>
                <a className="btn btn--outline btn--lg" href={site.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon className="i" /> WhatsApp</a>
              </div>
              <ul className="hero__trust">
                <li>
                  <span className="hero__stars" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} className="star" />)}</span>
                  <span><b>{site.rating.value}/5</b> Google · {site.rating.count} yorum</span>
                </li>
                <li><ShieldIcon className="i" /><span><b>TSE onaylı</b> test cihazları</span></li>
                <li><TimerIcon className="i" /><span><b>45–60 dk</b> içinde rapor</span></li>
              </ul>
            </div>

            <div className="hero__media">
              <figure className="hero__main">
                <Image src={photos.storefront.src} alt={photos.storefront.alt} fill priority sizes="(max-width: 1000px) 92vw, 40vw" />
              </figure>
              <figure className="hero__sub">
                <Image src={photos.hall.src} alt={photos.hall.alt} fill sizes="(max-width: 1000px) 45vw, 18vw" />
              </figure>
              <div className="hero__card">
                <ClockIcon className="i" />
                <div>
                  <small>Çalışma saatleri</small>
                  <b>{site.hours}</b>
                  <OpenBadge />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= GÜVEN ŞERİDİ ================= */}
        <section className="assure" aria-label="Neden bize güvenebilirsiniz">
          <div className="wrap assure__grid">
            {[
              { I: ShieldIcon, t: "Tarafsız ekspertiz", s: "Alıcıya ve satıcıya eşit mesafe" },
              { I: GaugeIcon, t: "Cihazlı ölçüm", s: "Dinamometre ve test hattı" },
              { I: DocIcon, t: "Belgeli rapor", s: "Yazılı ve görsel sonuçlar" },
              { I: AwardIcon, t: "Dynobil güvencesi", s: "81 ilde 250+ bayi" },
            ].map(({ I, t, s }) => (
              <div className="assure__item" key={t} data-reveal>
                <span className="assure__icon"><I className="i" /></span>
                <span><b>{t}</b><small>{s}</small></span>
              </div>
            ))}
          </div>
        </section>

        {/* ================= KURUMSAL ================= */}
        <section className="section" id="kurumsal" aria-labelledby="about-title">
          <div className="wrap about">
            <div className="about__media">
              <figure className="about__a" data-reveal="image">
                <Image src={photos.building.src} alt={photos.building.alt} fill sizes="(max-width: 1000px) 92vw, 34vw" />
              </figure>
              <figure className="about__b" data-reveal="image">
                <Image src={photos.signNight.src} alt={photos.signNight.alt} fill sizes="(max-width: 1000px) 45vw, 18vw" />
              </figure>
              <div className="about__stamp" data-reveal>
                <b><span data-count="250">0</span>+</b>
                <span>Dynobil bayisi<br />81 ilde</span>
              </div>
            </div>

            <div className="about__copy">
              <SectionHead
                id="about-title"
                kicker="Kurumsal"
                title={<>Kumluca&apos;nın kurumsal <em>oto ekspertiz</em> noktası</>}
              />
              <p data-reveal>
                Dynobil Kumluca Oto Ekspertiz, Türkiye&apos;nin ilk kurumsal oto ekspertiz markası Dynobil&apos;in Kumluca yetkili
                bayisidir. Ahmet Ali Ağa Bulvarı üzerindeki tesisimizde, ikinci el araç alım-satımında karar vermenizi
                kolaylaştıracak tüm testleri tek çatı altında yapıyoruz.
              </p>
              <p data-reveal>
                Amacımız, aracın gerçek durumunu ölçülebilir verilerle ortaya koymak. Bu nedenle her ekspertizde aynı
                standart prosedürü uyguluyor, sonuçları yazılı ve görsel olarak belgeliyor, raporu alıcı ve satıcıya birlikte açıklıyoruz.
              </p>

              <div className="values">
                {values.map((v, i) => {
                  const I = valueIcons[i];
                  return (
                    <div className="value" key={v.title} data-reveal>
                      <I className="value__i" />
                      <div><h3>{v.title}</h3><p>{v.text}</p></div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="wrap figures">
            {[
              { v: 4.9, dec: 1, suf: "/5", t: "Google müşteri puanı" },
              { v: 93, suf: "", t: "Doğrulanmış Google yorumu" },
              { v: 15, suf: " yıl", t: "Dynobil sektör tecrübesi" },
              { v: 6, suf: " gün", t: "Haftalık hizmet günü" },
            ].map((f) => (
              <div className="figure" key={f.t} data-reveal>
                <b><span data-count={f.v} data-dec={f.dec ?? 0}>0</span>{f.suf}</b>
                <span>{f.t}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ================= HİZMETLER ================= */}
        <section className="section section--tint" id="hizmetler" aria-labelledby="svc-title">
          <div className="wrap">
            <div className="shead-row">
              <SectionHead
                id="svc-title"
                kicker="Hizmetlerimiz"
                title={<>Kumluca&apos;da kapsamlı <em>araç ekspertizi</em></>}
                lead="Aracınız, Dynobil standartlarında belirlenmiş test adımlarından geçer. Her test, kalibre edilmiş cihazlarla ve uzman personel tarafından yapılır."
              />
              <a className="btn btn--dark" href={tel} data-reveal>Paket bilgisi alın <ArrowIcon className="i" /></a>
            </div>

            <div className="services">
              {services.map((s, i) => (
                <article className="service" key={s.title} data-reveal>
                  <figure className="service__img">
                    <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 23vw" />
                    <span className="service__no">{String(i + 1).padStart(2, "0")}</span>
                  </figure>
                  <div className="service__body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="extras">
              <p className="extras__label" data-reveal>Ek hizmetler</p>
              <div className="extras__grid">
                {extras.map((x, i) => {
                  const I = extraIcons[i];
                  return (
                    <div className="extra" key={x.title} data-reveal>
                      <span className="extra__icon"><I className="i" /></span>
                      <div><h3>{x.title}</h3><p>{x.text}</p></div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================= SÜREÇ ================= */}
        <section className="section" id="surec" aria-labelledby="proc-title">
          <div className="wrap">
            <SectionHead id="proc-title" kicker="Ekspertiz süreci" title={<>Dört adımda <em>güvenli karar</em></>} center />
            <ol className="process">
              {steps.map((s, i) => (
                <li className="process__step" key={s.title} data-reveal>
                  <span className="process__no">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= FOTOĞRAF BANDI ================= */}
        <section className="band" aria-label="Randevu çağrısı">
          <Image src={photos.rollers.src} alt="" fill sizes="100vw" className="band__img" />
          <div className="band__shade" />
          <div className="wrap band__inner">
            <div data-reveal>
              <p className="kicker kicker--light">Almadan önce</p>
              <h2 className="band__title">Aracı tahminle değil,<br />ölçümle alın.</h2>
            </div>
            <div className="band__actions" data-reveal>
              <a className="btn btn--primary btn--lg" href={tel}><PhoneIcon className="i" /> {site.phone}</a>
              <a className="btn btn--glass btn--lg" href={site.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon className="i" /> WhatsApp ile randevu</a>
            </div>
          </div>
        </section>

        {/* ================= KARŞILAŞTIRMA ================= */}
        <section className="section" aria-labelledby="cmp-title">
          <div className="wrap compare-wrap">
            <SectionHead
              id="cmp-title"
              kicker="Neden ekspertiz?"
              title={<>Ekspertizli alım ile <em>ekspertizsiz alım</em> arasındaki fark</>}
              lead="İlanda görünen hâl ile aracın gerçek durumu çoğu zaman aynı değildir. Ekspertiz, bu farkı satın almadan önce görmenizi sağlar."
            />
            <div className="ctable" role="table" aria-label="Ekspertizsiz ve Dynobil ekspertizli alım karşılaştırması" data-reveal>
              <div className="ctable__row ctable__row--head" role="row">
                <span role="columnheader">Kontrol</span>
                <span role="columnheader">Ekspertizsiz</span>
                <span role="columnheader">Dynobil Kumluca ile</span>
              </div>
              {comparison.map((c) => (
                <div className="ctable__row" role="row" key={c.k}>
                  <span role="cell">{c.k}</span>
                  <span role="cell" className="ctable__no"><CrossIcon className="i" />{c.without}</span>
                  <span role="cell" className="ctable__yes"><CheckIcon className="i" />{c.with}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= GALERİ ================= */}
        <section className="section section--tint" id="galeri" aria-labelledby="gal-title">
          <div className="wrap">
            <div className="shead-row">
              <SectionHead id="gal-title" kicker="Galeri" title={<>Tesisimizden <em>kareler</em></>} lead="Kumluca bayimizin dış cephesi, ekspertiz salonu ve test hattından görüntüler." />
              <a className="btn btn--outline" href={site.instagram} target="_blank" rel="noopener" data-reveal><InstagramIcon className="i" /> Instagram</a>
            </div>
            <Gallery />
          </div>
        </section>

        {/* ================= YORUMLAR ================= */}
        <section className="section" id="yorumlar" aria-labelledby="rev-title">
          <div className="wrap reviews-wrap">
            <div className="rating" data-reveal>
              <p className="kicker">Müşteri yorumları</p>
              <h2 id="rev-title" className="shead__title">Müşterilerimiz ne diyor?</h2>
              <div className="rating__score">
                <b>{site.rating.value}</b>
                <div>
                  <span className="hero__stars" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} className="star" />)}</span>
                  <small>Google&apos;da {site.rating.count} yorum</small>
                </div>
              </div>
              <a className="link" href={site.mapsUrl} target="_blank" rel="noopener">Tüm yorumları Google&apos;da görüntüleyin <ArrowIcon className="i" /></a>
            </div>
            <div className="reviews">
              {reviews.map((r) => (
                <blockquote className="review" key={r.who} data-reveal>
                  <span className="hero__stars" aria-hidden="true">{Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} className="star" />)}</span>
                  <p>{r.text}</p>
                  <footer><span className="review__avatar">{r.who[0]}</span><span><b>{r.who}</b><small>Google yorumu</small></span></footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* ================= REHBER (SEO içerik) ================= */}
        <section className="section section--tint" aria-labelledby="guide-title">
          <div className="wrap guide">
            <figure className="guide__img" data-reveal="image">
              <Image src={photos.under.src} alt={photos.under.alt} fill sizes="(max-width: 1000px) 92vw, 34vw" />
            </figure>
            <article className="guide__body">
              <p className="kicker" data-reveal>Rehber</p>
              <h2 id="guide-title" className="shead__title" data-reveal>Kumluca&apos;da ikinci el araç alırken ekspertiz rehberi</h2>
              <div className="guide__cols">
                <div data-reveal>
                  <h3>Ekspertiz neden gereklidir?</h3>
                  <p>İkinci el bir aracın ilanda görünen hâli ile gerçek durumu çoğu zaman aynı değildir. Lokal boya, değişen parça, şasi onarımı ya da silinmiş arıza kayıtları dışarıdan fark edilmez. Kumluca oto ekspertiz hizmetimiz bu belirsizliği cihazlı ölçümlerle ortadan kaldırır.</p>
                  <h3>Raporda nelere bakmalısınız?</h3>
                  <p>Önce kaporta-boya şemasını inceleyin; ardından dinamometre sonucundaki güç ve tork değerini fabrika değeriyle karşılaştırın. Fren dengesi, süspansiyon verimi ve beyin arıza kodları, aracın yakın gelecekte çıkarabileceği masrafları gösterir.</p>
                </div>
                <div data-reveal>
                  <h3>Ekspertize gelmeden önce</h3>
                  <p>Aracın ruhsatını yanınızda getirin, mümkünse satıcıyla birlikte gelin ve randevu alarak bekleme süresini ortadan kaldırın. Ekspertiz ortalama 45 dakika ile 1 saat sürer.</p>
                  <h3>Batı Antalya&apos;nın ekspertiz noktası</h3>
                  <p>Bayimiz Kumluca merkezde, Ahmet Ali Ağa Bulvarı üzerindedir. Finike, Demre, Mavikent, Beykonak ve Adrasan&apos;dan araç alanlar için en yakın Dynobil ekspertiz noktasıyız.</p>
                </div>
              </div>
              <ul className="areas" aria-label="Hizmet bölgeleri">
                {site.areas.map((a) => <li key={a}><PinIcon className="i" />{a}</li>)}
              </ul>
            </article>
          </div>
        </section>

        {/* ================= SSS ================= */}
        <section className="section" id="sss" aria-labelledby="faq-title">
          <div className="wrap faq-wrap">
            <div className="faq-side">
              <SectionHead id="faq-title" kicker="Sıkça sorulan sorular" title={<>Kumluca oto ekspertiz hakkında <em>merak edilenler</em></>} />
              <div className="faq-help" data-reveal>
                <p>Sorunuzun cevabını bulamadınız mı?</p>
                <a className="btn btn--primary" href={tel}><PhoneIcon className="i" /> {site.phone}</a>
              </div>
            </div>
            <div className="faq">
              {faqs.map((f, i) => (
                <details key={f.q} data-reveal open={i === 0}>
                  <summary>{f.q}<i aria-hidden="true" /></summary>
                  <div className="faq__a"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ================= İLETİŞİM ================= */}
        <section className="section section--tint" id="iletisim" aria-labelledby="contact-title">
          <div className="wrap">
            <SectionHead id="contact-title" kicker="İletişim" title={<>Bize <em>ulaşın</em></>} lead="Randevu ve paket bilgisi için arayabilir, WhatsApp üzerinden yazabilir ya da doğrudan bayimize gelebilirsiniz." />
            <div className="contact">
              <div className="contact__cards">
                <a className="ccard" href={site.directionsUrl} target="_blank" rel="noopener" data-reveal>
                  <span className="ccard__icon"><PinIcon className="i" /></span>
                  <span><small>Adres</small><b>{site.address.street}</b><em>{site.address.postalCode} {site.address.locality} / {site.address.region}</em></span>
                  <ArrowIcon className="ccard__go" />
                </a>
                <a className="ccard" href={tel} data-reveal>
                  <span className="ccard__icon"><PhoneIcon className="i" /></span>
                  <span><small>Telefon</small><b>{site.phone}</b><em>Randevu ve bilgi hattı</em></span>
                  <ArrowIcon className="ccard__go" />
                </a>
                <a className="ccard" href={site.whatsapp} target="_blank" rel="noopener" data-reveal>
                  <span className="ccard__icon"><WhatsAppIcon className="i" /></span>
                  <span><small>WhatsApp</small><b>Mesaj gönderin</b><em>Hızlı randevu için</em></span>
                  <ArrowIcon className="ccard__go" />
                </a>
                <div className="ccard" data-reveal>
                  <span className="ccard__icon"><ClockIcon className="i" /></span>
                  <span><small>Çalışma saatleri</small><b>{site.hours}</b><em>Pazar kapalı</em><OpenBadge /></span>
                </div>
              </div>
              <div className="contact__map" data-reveal>
                <iframe
                  title="Dynobil Kumluca Oto Ekspertiz harita konumu"
                  src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&hl=tr&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="wrap footer__grid">
          <div className="footer__brand">
            <a href="#top" className="brand brand--light">
              <span className="brand__mark"><Mark /></span>
              <span className="brand__text"><b>DYNOBİL</b><small>Kumluca Oto Ekspertiz</small></span>
            </a>
            <p>Dynobil Kumluca yetkili bayi. İkinci el araç alım-satımında tarafsız, cihazlı ve belgeli oto ekspertiz hizmeti.</p>
            <div className="footer__social">
              <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram"><InstagramIcon className="i" /></a>
              <a href={site.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp"><WhatsAppIcon className="i" /></a>
              <a href={tel} aria-label="Telefon"><PhoneIcon className="i" /></a>
            </div>
          </div>
          <nav aria-label="Alt menü">
            <h3>Kurumsal</h3>
            <ul>
              <li><a href="#kurumsal">Hakkımızda</a></li>
              <li><a href="#surec">Ekspertiz süreci</a></li>
              <li><a href="#galeri">Galeri</a></li>
              <li><a href="#yorumlar">Müşteri yorumları</a></li>
              <li><a href="#sss">Sıkça sorulan sorular</a></li>
            </ul>
          </nav>
          <div>
            <h3>Hizmetler</h3>
            <ul>{services.slice(0, 6).map((s) => <li key={s.title}><a href="#hizmetler">{s.title}</a></li>)}</ul>
          </div>
          <div>
            <h3>İletişim</h3>
            <ul className="footer__contact">
              <li><PinIcon className="i" /><span>{site.address.street}<br />{site.address.postalCode} {site.address.locality} / {site.address.region}</span></li>
              <li><PhoneIcon className="i" /><a href={tel}>{site.phone}</a></li>
              <li><ClockIcon className="i" /><span>{site.hours}<br />Pazar kapalı</span></li>
            </ul>
          </div>
        </div>
        <div className="wrap footer__bottom">
          <small>© {new Date().getFullYear()} Dynobil Kumluca Oto Ekspertiz. Tüm hakları saklıdır.</small>
          <small>Dynobil markası Dynobil Oto Ekspertiz&apos;e aittir. Bu site Kumluca yetkili bayisine aittir.</small>
        </div>
      </footer>

      {/* ================= MOBİL ALT ÇUBUK ================= */}
      <nav className="mbar" aria-label="Hızlı iletişim">
        <a href={tel}><PhoneIcon className="i" /> Ara</a>
        <a href={site.whatsapp} target="_blank" rel="noopener"><WhatsAppIcon className="i" /> WhatsApp</a>
        <a href={site.directionsUrl} target="_blank" rel="noopener"><PinIcon className="i" /> Yol Tarifi</a>
      </nav>
      <a className="wa-float" href={site.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp ile yazın"><WhatsAppIcon /></a>
    </>
  );
}
