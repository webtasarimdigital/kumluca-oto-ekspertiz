// Tüm işletme bilgileri ve içerik tek yerde. Değişiklik olursa sadece burayı güncelleyin.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kumluca-oto-ekspertiz.vercel.app";

/* ------------------------------------------------------------------
   Fotoğraflar — Dynobil Kumluca Google İşletme Profili'nden.
   Kendi yüksek çözünürlüklü fotoğraflarınızı /public/img altına koyup
   ilgili "src" değerini "/img/dosya-adi.jpg" yapabilirsiniz.
   ------------------------------------------------------------------ */
const g = (id: string, w = 1600) => `https://lh3.googleusercontent.com/gps-cs-s/${id}=w${w}`;

export type Photo = { src: string; w: number; h: number; alt: string };

export const photos = {
  // Güncel çekimler (firma tarafından iletildi, /public/img)
  facade: { src: "/img/kumluca-oto-ekspertiz-dynobil-bayi-cephe.jpg", w: 2048, h: 1536, alt: "Dynobil Kumluca Oto Ekspertiz güvenilir ekspertiz noktası bina cephesi ve araç girişi" },
  salon: { src: "/img/kumluca-oto-ekspertiz-dynobil-salon.jpg", w: 2048, h: 1536, alt: "Dynobil Kumluca ekspertiz salonu, lift ve fren-süspansiyon test hattı" },
  salonLine: { src: "/img/kumluca-oto-ekspertiz-salonu-test-hatti.jpg", w: 2048, h: 1536, alt: "Kumluca oto ekspertiz salonunda dinamometre ve yanal kayma test hattı" },
  storefront: { src: g("ANWiy9QqsoDWiaY6HQrMG0iCgSlz5JnaW4d9evSqsMzah7FzWuTVmyoPRqUA-6xyiGALFAloSSFCEZM_seCSiNM5-zFXJ-TsIGFs66JibtlZ6rUt_dxT9jo7elU4YEYOvcdhezoSe8XVjA", 1800), w: 2250, h: 4000, alt: "Dynobil Kumluca Oto Ekspertiz bayi binası ve giriş cephesi" },
  building: { src: g("ANWiy9R0U88idtfuKaiLlUddmtj8SMOQjKyGXRKD6VZmbDOLuiTeC97hf43y-UAwlst7tDHqZtB959XOn5JClpRnEC2yQOGafplsKJOhsbmHS7rgRQu73UJGUWoV1SQBgEM4mnf4Unxf"), w: 1024, h: 768, alt: "Kumluca Ahmet Ali Ağa Bulvarı üzerindeki Dynobil oto ekspertiz binası" },
  front: { src: g("ANWiy9QQ1UtZHxqpJaf1y5guuP2Fe7yRqLhJcp9Fjh6CcPyOf1ZT_hukP60P2_yRXfQlsE1HQOScZoOoT3fBZ06TTwSAXZ25E6u_E89v4xR16JeLxiGk54iYa5FtNUr3QUFjVkTUZ6Yt1Q"), w: 768, h: 1024, alt: "Dynobil Kumluca tabelası ve araç kabul girişi" },
  exterior: { src: g("ANWiy9RE6446DRiRYIpn-o5Mdk_ZuDcu5N6moeP5fIK0gsswFJelb0HM6ybLIJYLo0TIYa6yV7dkoOWdlRmkBjOjKLTF0gLX3WOPAlf1vPZWf2FPCxk54id5D5fCYy0krgXvTDXPiHZc"), w: 1024, h: 768, alt: "Ekspertiz için bekleyen araç, Dynobil Kumluca dış cephe" },
  entranceNight: { src: g("ANWiy9T6CGQCE8sEd7etwgu9ayznPd7eY3J4i9a4krJI2jYKpDOHaQIdCs13cU0QfroqDBcaNdQbmGZTjl8kG3oLQ_LwSU-dnH3-uDE76SAVFV7_E97MV7DhS6gGPn47dwid4ARo_o-H", 1400), w: 1242, h: 2208, alt: "Dynobil Kumluca ekspertiz girişi, akşam görünümü" },
  signNight: { src: g("ANWiy9SB9jTxtEBo3zye6ewQ42_VbR0JQPSJIrJLgg-K4HSgjAWM4hADG0MbJIc77Q4rOYLjeupWg5FvGdMaZpoeYfeCgFd8R7WG3ewmuYahlkzqPYpeReTtQDY6dEzFf_geOsjXLn9Q"), w: 1536, h: 2048, alt: "Dynobil güvenilir ekspertiz noktası ışıklı tabelası, Kumluca" },
  hall: { src: g("ANWiy9QMtn8Q0f9TwNdJks97BluzNLKLoz90lAxOm0a80L4VY53gYwQsDKlv1JEl1Ncvd2z6EA93T_8UMJctdi1MBVcGlff-jiTBij7Z4F9kQkGs55gr3IiAL2fXdL-9owLXMCLsbjVue0sFtYIv"), w: 1115, h: 1075, alt: "Dynobil Kumluca ekspertiz salonu ve dinamometre test hattı" },
  lane: { src: g("ANWiy9TsL6YRnSY5MTj_UgoNuC9etjJcRQ6XAWlwpwGhMKs5359sKEOa0UESP4cqOf3e26bEDD_ZVEWaJjJU8yeGLL_nNmtUO-5M6QmVumgCOmTP2fLDPQv0OJytMfoEv9bcFlHIbIFF"), w: 1024, h: 768, alt: "Ekspertiz test hattı ve araç giriş rampası" },
  plate: { src: g("ANWiy9Sw8603gxXAPZp1PgQXSlVJnAgVm2H2eDX9X-VNX-hBHISZpElIIKUpptYHqLXxg6MKK-dPEGifPlt-Mj4uwBQWa6W02DcIZ_g1NN7vQr5UGPU2CuNb35vRzuEF7kwAtiliBlqP"), w: 768, h: 1024, alt: "Yanal kayma test plakası ve ekspertiz hattı" },
  rollers: { src: g("ANWiy9RwRWTPZ7ZzvSdpTMP0GlXJ3faQY1Pl66-3N6ToRDyeAmWHLQRPx0tWQPB-S6rT2PWUV25Qan-jDakJE9N1KQFgkzTZdZIHkKca1Qc6AHY6tz999OEPEPlFtmy6Mri_Qs5hGqrCWQ"), w: 1024, h: 768, alt: "Fren ve süspansiyon test platformları" },
  rollers2: { src: g("ANWiy9T4oKkDzyJPYzbi5mpGMVqc7Tk2K_txFbvgbIgtubWB2mPmKr-fRFCwSfuL9af9BMARH_sMOCpaaMV0Cm0iXT4feZRB2aDw02NEPoDEjf-DaVbPqC1ZNwfeBD22q7UCMqXXD7Jx"), w: 768, h: 1024, alt: "Süspansiyon ve fren test cihazı merdaneleri" },
  car: { src: g("ANWiy9TU6pLxUDJ6XaQj7HJXxqg9EslUOolJgLlf84IU7nZeh9_IiKY1CIX7-_l5mngfIrVqyu-N8m5W8YafBZs4htFqEVWSIsSmxm7THx0h50-LEDybrQ_PuFKyqWXjK4uGkU7bfJdC9kBXqVU"), w: 1170, h: 848, alt: "Kaporta ve boya kontrolü yapılan beyaz otomobil" },
  software: { src: g("ANWiy9Q-ehyNgzGcuquNf5Bs5RlDRphSRmO1qmToIfvpObN604AJWNNQambeSEoTRDDVZlVUiE2Z1lcvYq0DFP63kpOkpSsT7sYIxuCjl-e3oXR3OPV_b7nPsA9uqDWv5stjOg9oQoDa", 1400), w: 2160, h: 3840, alt: "Dynobil ekspertiz yazılımı ile test sonuçlarının raporlanması" },
  under: { src: g("ANWiy9QPcRDWdxXzlr8yAKOBKBp8eqiRtw77xCU4swuPCo7sZXouZ6oT9l_ObAPxjPHSjNmlExVqL6s1vrjRThZ3-QUNuJ6sRlFNTfq7mpLbkyQ96anzU3LhQkj20nirBRe8JByxbMWcUg"), w: 846, h: 1504, alt: "Lift üzerinde alt takım, aks ve körük kontrolü" },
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
export const services: { title: string; text: string; photo: Photo }[] = [
  { title: "Dinamometre Performans Testi", text: "Aracın beygir gücü, torku ve yürüyen aksamı dinamometre üzerinde gerçek yol yükünde ölçülür; fabrika değerinden sapmalar raporlanır.", photo: photos.salonLine },
  { title: "Kaporta & Boya Kontrolü", text: "Her panelde mikron ölçümü yapılır; orijinal, lokal boyalı, boyalı ve değişen parçalar şema üzerinde tek tek gösterilir.", photo: photos.car },
  { title: "Beyin (OBD) Kontrolü", text: "Motor beyni ve elektronik ünitelerdeki kayıtlı ya da silinmiş arıza kodları cihazla okunur, sistem hataları tespit edilir.", photo: photos.software },
  { title: "Fren Kontrolü", text: "Ön ve arka akslarda fren kuvveti, sağ-sol dengesi ve el freni verimi test cihazında ölçülerek güvenlik durumu belirlenir.", photo: photos.rollers },
  { title: "Süspansiyon Testi", text: "Amortisör ve yay sistemlerinin verimi ölçülür; konfor ve yol tutuşunu etkileyen sorunlar ortaya çıkarılır.", photo: photos.rollers2 },
  { title: "Yanal Kayma Testi", text: "Araç düz hatta ilerlerken sağa-sola ne kadar saptığı ölçülür; rot-balans ve şasi kaynaklı sorunlar tespit edilir.", photo: photos.plate },
  { title: "Alt Takım & Lift Kontrolü", text: "Araç liftle kaldırılır; şasi, travers, aks, körük, egzoz, yağ kaçağı ve darbe izleri uzman gözüyle incelenir.", photo: photos.under },
  { title: "Detaylı Ekspertiz Raporu", text: "Tüm test sonuçları yazılı ve görsel olarak raporlanır; uzmanımız raporu alıcı ve satıcıya tarafsızca açıklar.", photo: photos.lane },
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

export const gallery: Photo[] = [
  photos.facade, photos.salon, photos.salonLine,
  photos.building, photos.hall, photos.signNight, photos.rollers, photos.lane, photos.front,
  photos.car, photos.entranceNight, photos.under, photos.exterior, photos.plate, photos.rollers2,
];
