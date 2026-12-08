# Dynobil Kumluca Oto Ekspertiz — Web Sitesi

Hedef anahtar kelime: **"kumluca oto ekspertiz"** (+ "kumluca ekspertiz", "dynobil kumluca", "finike / demre oto ekspertiz").

**Teknoloji:** Next.js 16 (App Router) · React 19 · TypeScript. Sayfa statik olarak üretilir; Vercel'de ek ayar gerekmez. Animasyonlar hafif (yalnızca transform/opacity, tek seferlik) — mobilde takılma yapmaz.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # üretim derlemesi
```

## Yapı
| Yol | Ne işe yarar |
|---|---|
| `lib/site.ts` | **Tüm işletme bilgileri tek yerde**: telefon, adres, saatler, hizmetler, SSS, yorumlar, galeri, kontrol noktaları |
| `app/page.tsx` | Ana sayfa + Schema.org verisi (AutoRepair, WebSite, FAQPage) |
| `app/layout.tsx` | SEO meta etiketleri, Open Graph, fontlar |
| `app/globals.css` | Tasarım sistemi ve tüm animasyonlar |
| `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` | Otomatik `/sitemap.xml`, `/robots.txt`, manifest |
| `components/Gallery.tsx` | Galeri + tam ekran görüntüleyici (klavye destekli) |
| `components/Header.tsx` | Üst bar, sabit menü, mobil menü |
| `components/Reveal.tsx` | Görünür olunca belirme animasyonları ve sayaçlar |

## Ortam değişkeni
Vercel → Settings → Environment Variables:
```
NEXT_PUBLIC_SITE_URL=https://alanadiniz.com
```
Canonical, sitemap, robots ve Open Graph adresleri buradan üretilir (varsayılan: `https://kumluca-oto-ekspertiz.vercel.app`).

## Yayına almadan önce
1. **Alan adı:** Anahtar kelimeyi içeren bir alan adı bağlayın ve `NEXT_PUBLIC_SITE_URL`'i ayarlayın.
2. **Fotoğraflar:** Sitedeki tüm görseller `public/img/` içindeki güncel firma çekimleri. Yeni fotoğraf eklemek için dosyayı oraya koyup `lib/site.ts` içindeki `photos` ve `gallery` listelerine ekleyin (Next.js otomatik olarak AVIF/WebP'ye çevirip küçültüyor). Çoğu 1024 px; daha net bir görünüm için yüksek çözünürlüklü fotoğraflarınızı `public/img/` altına koyup `lib/site.ts`'deki `photos` listesinde ilgili `src` değerini değiştirin. Dosya adları SEO uyumlu olsun: `kumluca-oto-ekspertiz-dyno-test.jpg`.
3. **Instagram:** `instagram.com/dynobil_kumluca` şu an "sayfa bulunamadı" veriyor — doğru kullanıcı adını `lib/site.ts` içinde düzeltin.

## Google'da 1. sayfa için kontrol listesi
- [ ] Siteyi **Google Search Console**'a ekleyin, `/sitemap.xml` gönderin, ana sayfa için "Dizine eklenmesini iste" deyin.
- [ ] **Google İşletme Profili** → "Web sitesi" alanına bu siteyi ekleyin (şu an boş). Yerel sıralamada en etkili adımlardan biri.
- [ ] İşletme adı, adres ve telefon her yerde birebir aynı olsun: *Dynobil Kumluca Oto Ekspertiz · Meydan Mah. Ahmet Ali Ağa Blv. No:77 · 0553 033 41 27 (Mert Topal)*. Google İşletme Profili, `dynobil.com/bayiler/kumluca-oto-ekspertiz` (şu an 0553 644 77 43 ve Furkan Şahin yazıyor) ve eski `kumluca.dynobil.com` sitesi (0543 269 97 97) güncel değil; hepsini 0553 033 41 27 olarak güncelletin.
- [ ] Müşterilerden "Kumluca" ve "ekspertiz" kelimelerinin geçtiği Google yorumları isteyin, her yoruma yanıt verin.
- [ ] Google İşletme Profili'ne haftada 1–2 fotoğraf / gönderi ekleyin.
- [ ] Dynobil bayi sayfasından (`dynobil.com/bayiler/kumluca-oto-ekspertiz`) bu siteye link verilmesini isteyin.
