# Dynobil Kumluca Oto Ekspertiz — Web Sitesi (Taslak v1)

Hedef anahtar kelime: **"kumluca oto ekspertiz"** (ve "kumluca ekspertiz", "finike oto ekspertiz", "demre oto ekspertiz").

Saf HTML + CSS + JS; derleme gerektirmez. Herhangi bir statik hostinge (Netlify, Vercel, GitHub Pages, cPanel) doğrudan yüklenebilir.

## Dosyalar
| Dosya | Açıklama |
|---|---|
| `index.html` | Tek sayfa site, tüm SEO meta etiketleri ve Schema.org (AutoRepair + FAQPage) verisi |
| `assets/css/style.css` | Tasarım ve animasyonlar (Dynobil turuncusu `#F68220`) |
| `assets/js/main.js` | Dyno göstergesi, sayaçlar, kaydırma animasyonları, manyetik butonlar, "şu an açık" rozeti |
| `assets/img/og-image.jpg` | WhatsApp/sosyal medya paylaşım görseli |
| `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html` | Teknik SEO dosyaları |

## Yayına almadan önce yapılacaklar
1. **Alan adı:** Tüm `https://kumlucaotoekspertiz.com/` geçen yerleri gerçek alan adınızla değiştirin (`index.html`, `robots.txt`, `sitemap.xml`). Mümkünse anahtar kelimeyi içeren bir alan adı alın (ör. `kumlucaotoekspertiz.com`).
2. **Fotoğraflar:** Galeri görselleri şu an Google Haritalar'daki işletme fotoğraflarından doğrudan çağrılıyor. Kalıcılık ve hız için bu fotoğrafları (ve Instagram'daki en iyi karelerinizi) `assets/img/` içine `.webp` olarak koyup `src` adreslerini değiştirin. Dosya adlarını SEO uyumlu verin: `kumluca-oto-ekspertiz-dyno-test.webp` gibi.
3. **Instagram linki:** `instagram.com/dynobil_kumluca` şu an "sayfa bulunamadı" veriyor; doğru kullanıcı adını yazın.
4. **Logo:** Şu an logo yerine SVG gösterge ikonu + yazı var. Resmi Dynobil logosunu kullanmak isterseniz `.logo__mark` içine koyabilirsiniz.

## Google'da 1. sayfa için kontrol listesi
- [ ] Siteyi yayına alın, **Google Search Console**'a ekleyin ve `sitemap.xml` gönderin.
- [ ] **Google İşletme Profili**'nde "Web sitesi" alanına bu sitenin adresini ekleyin (şu an boş görünüyor — yerel sıralamada en büyük etkenlerden biri).
- [ ] İşletme adı, adres ve telefon (NAP) her yerde aynı olsun: *Dynobil Kumluca Oto Ekspertiz · Meydan Mah. Ahmet Ali Ağa Blv. No:77 · 0553 644 77 43*. Eski `kumluca.dynobil.com` sitesindeki 0543 269 97 97 numarası ve saatler güncel değil; Dynobil merkezden güncelletin.
- [ ] Müşterilerden yorumlarında "Kumluca" ve "ekspertiz" geçen Google yorumları istemeye devam edin; tüm yorumlara yanıt verin.
- [ ] Google İşletme Profili'ne haftada 1–2 gönderi + fotoğraf ekleyin.
- [ ] Dynobil'in bayi sayfasından (`dynobil.com/bayiler/kumluca-oto-ekspertiz`) bu siteye link verilmesini isteyin.
