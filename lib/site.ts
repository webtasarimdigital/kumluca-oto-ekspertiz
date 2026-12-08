// Tüm işletme bilgileri ve içerik tek yerde. Değişiklik olursa sadece burayı güncelleyin.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kumluca-oto-ekspertiz.vercel.app";

export type Photo = { src: string; w: number; h: number; alt: string };

/** Güncel firma fotoğrafları (/public/img). Yeni fotoğraf eklemek için dosyayı oraya koyup buraya ekleyin. */
export const photos = {
  facade: { src: "/img/kumluca-oto-ekspertiz-dynobil-bayi-cephe.jpg", w: 2048, h: 1536, alt: "Dynobil Kumluca Oto Ekspertiz güvenilir ekspertiz noktası bina cephesi ve araç girişi" },
  salon: { src: "/img/kumluca-oto-ekspertiz-dynobil-salon.jpg", w: 2048, h: 1536, alt: "Dynobil Kumluca ekspertiz salonu, lift ve fren-süspansiyon test hattı" },
  salonLine: { src: "/img/kumluca-oto-ekspertiz-salonu-test-hatti.jpg", w: 2048, h: 1536, alt: "Kumluca oto ekspertiz salonunda dinamometre ve yanal kayma test hattı" },
} satisfies Record<string, Photo>;

export const site = {
  name: "Dynobil Kumluca Oto Ekspertiz",
  shortName: "Kumluca Oto Ekspertiz",
  phone: "0553 033 41 27",
  contactName: "Mert Topal",
  phoneE164: "+905530334127",
  whatsapp: "https://wa.me/905530334127?text=Merhaba%2C%20ekspertiz%20randevusu%20almak%20istiyorum.",
  instagram: "https://www.instagram.com/dynobil_kumluca/",
  dynobilPage: "https://dynobil.com/bayiler/kumluca-oto-ekspertiz",
  address: {
    street: "Meydan Mah. Ahmet Ali Ağa Bulvarı No:77 Daire:13",
    locality: "Kumluca",
    region: "Antalya",
    postalCode: "07350",
  },
  geo: { lat: 36.3575913, lng: 30.2837906 },
  mapsUrl: "https://www.google.com/maps/place/?q=place_id:0x14c2253fe289114d:0xe4687cf4a1463b58",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=36.3575913,30.2837906",
  hours: "Pazartesi – Cumartesi 08:00 – 19:00",
  rating: { value: "4,9", count: 93 },
  areas: ["Kumluca Merkez", "Finike", "Demre", "Mavikent", "Beykonak", "Adrasan", "Sahilkent", "Hasyurt", "Sarıcasu", "Karşıyaka"],
};

/** Ana hizmetler (fotoğraflı) */
export const services: { title: string; text: string; icon: string }[] = [
  { title: "Dinamometre Performans Testi", text: "Aracın beygir gücü, torku ve yürüyen aksamı dinamometre üzerinde gerçek yol yükünde ölçülür; fabrika değerinden sapmalar raporlanır.", icon: "dyno" },
  { title: "Kaporta & Boya Kontrolü", text: "Her panelde mikron ölçümü yapılır; orijinal, lokal boyalı, boyalı ve değişen parçalar şema üzerinde tek tek gösterilir.", icon: "body" },
  { title: "Beyin (OBD) Kontrolü", text: "Motor beyni ve elektronik ünitelerdeki kayıtlı ya da silinmiş arıza kodları cihazla okunur, sistem hataları tespit edilir.", icon: "obd" },
  { title: "Fren Kontrolü", text: "Ön ve arka akslarda fren kuvveti, sağ-sol dengesi ve el freni verimi test cihazında ölçülerek güvenlik durumu belirlenir.", icon: "brake" },
  { title: "Süspansiyon Testi", text: "Amortisör ve yay sistemlerinin verimi ölçülür; konfor ve yol tutuşunu etkileyen sorunlar ortaya çıkarılır.", icon: "suspension" },
  { title: "Yanal Kayma Testi", text: "Araç düz hatta ilerlerken sağa-sola ne kadar saptığı ölçülür; rot-balans ve şasi kaynaklı sorunlar tespit edilir.", icon: "lateral" },
  { title: "Alt Takım & Lift Kontrolü", text: "Araç liftle kaldırılır; şasi, travers, aks, körük, egzoz, yağ kaçağı ve darbe izleri uzman gözüyle incelenir.", icon: "lift" },
  { title: "Detaylı Ekspertiz Raporu", text: "Tüm test sonuçları yazılı ve görsel olarak raporlanır; uzmanımız raporu alıcı ve satıcıya tarafsızca açıklar.", icon: "report" },
];

/** Ek hizmetler (Dynobil Kumluca paylaşımlarından) */
export const extras = [
  { title: "Mor Işık (UV) Boya Kontrolü", text: "Gözle görülmeyen boya, macun ve onarım izlerini mor ışık teknolojisiyle ortaya çıkarıyoruz." },
  { title: "Motor Aşınma & Conta Yanık Testi", text: "Motor aşınma seviyesi ve silindir kapak contasının durumu test sıvısıyla kontrol edilir." },
  { title: "Uzaktan Ekspertiz", text: "Şehir dışından araç alanlar için ekspertizi yapıyor, raporu size iletiyoruz; yol ve zaman kaybı yaşamazsınız." },
];

export const steps = [
  { title: "Randevu", text: "Telefonla ya da WhatsApp üzerinden size uygun saati belirleyelim." },
  { title: "Araç Kabul", text: "Aracı bayimize getirin; ruhsat bilgileri ve kilometre kayıt altına alınır." },
  { title: "Cihazlı Testler", text: "Dinamometre, fren, süspansiyon, yanal kayma, boya ve beyin testleri yapılır." },
  { title: "Rapor & Bilgilendirme", text: "Ortalama 45–60 dakikada rapor hazırlanır, uzmanımız sonuçları açıklar." },
];

export const values = [
  { title: "Tarafsızlık", text: "Alıcıya da satıcıya da aynı mesafedeyiz. Raporumuz yalnızca aracın gerçek durumunu yansıtır." },
  { title: "Teknoloji", text: "TSE onaylı dinamometre, fren-süspansiyon test hattı, boya ölçüm ve beyin okuma cihazları." },
  { title: "Kurumsal Güvence", text: "81 ilde 250'den fazla bayisi bulunan Dynobil'in standartları ve rapor sistemi." },
];

export const comparison = [
  { k: "Kaporta & boya durumu", without: "Gözle tahmin", with: "Panel panel mikron ölçümü" },
  { k: "Motor performansı", without: "Kısa test sürüşü", with: "Dinamometrede güç ve tork ölçümü" },
  { k: "Elektronik arızalar", without: "Görünmez", with: "Beyin (OBD) taraması" },
  { k: "Fren & süspansiyon", without: "Hissiyat", with: "Test hattında ölçüm" },
  { k: "Alt takım & şasi", without: "Kontrol edilemez", with: "Liftte detaylı inceleme" },
  { k: "Pazarlık gücü", without: "Belge yok", with: "Yazılı + görsel rapor" },
];

export const reviews = [
  { text: "Kumluca Dynobil Oto Ekspertiz'e ilgi, alaka ve profesyonel hizmetlerinden dolayı çok teşekkür ederim. İşlerini gerçekten titizlikle ve büyük bir özveriyle yapıyorlar.", who: "Deniz Y." },
  { text: "Personelin hem alıcı hem de satıcı ile diyalogları mütevazı ve tarafsız. Olması gerektiği gibi. İlgi ve alakaları için teşekkür ederim.", who: "Kemal K." },
  { text: "Aracımda söylenenin dışında şeyler çıktı; hepsini tek tek bulup raporlu bir şekilde önüme koydular. Çok memnun kaldım, herkese tavsiye ediyorum.", who: "Baran A." },
];

export const faqs = [
  { q: "Kumluca'da oto ekspertiz nerede yaptırılır?", a: "Dynobil Kumluca Oto Ekspertiz, Meydan Mahallesi Ahmet Ali Ağa Bulvarı No:77, Kumluca / Antalya adresinde pazartesi–cumartesi 08:00–19:00 arasında hizmet verir." },
  { q: "Oto ekspertiz ne kadar sürer?", a: "Seçilen pakete ve aracın durumuna göre ortalama 45 dakika ile 1 saat arasında tamamlanır." },
  { q: "Kumluca oto ekspertiz fiyatları ne kadar?", a: "Fiyat, seçtiğiniz paketin kapsamına göre değişir. Güncel paket fiyatları için 0553 033 41 27 numarasından Mert Topal'a ulaşabilir veya WhatsApp üzerinden yazabilirsiniz." },
  { q: "Ekspertiz ücretini kim öder?", a: "Genellikle aracın durumunu öğrenmek isteyen alıcı öder; ancak alıcı ve satıcı kendi aralarında farklı şekilde anlaşabilir." },
  { q: "Dinamometre (dyno) testi nedir?", a: "Dinamometre testi aracın motor gücünü ve torkunu yük altında ölçer. Fabrika değeriyle karşılaştırıldığında motor ve aktarma organlarında gizli bir sorun olup olmadığını gösterir." },
  { q: "Uzaktan ekspertiz yapıyor musunuz?", a: "Evet. Şehir dışından araç alacak müşterilerimiz için aracın ekspertizini yapıp raporu iletiyoruz; böylece yol ve zaman kaybı yaşamazsınız." },
  { q: "Finike ve Demre'den gelen araçlara hizmet veriyor musunuz?", a: "Evet. Finike, Demre, Mavikent, Beykonak, Adrasan ve çevresinden gelen tüm araçlara Kumluca bayimizde ekspertiz hizmeti veriyoruz." },
];

export const gallery: Photo[] = [photos.facade, photos.salon, photos.salonLine];
