// Tüm işletme bilgileri tek yerde. Değişiklik olursa sadece burayı güncelleyin.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kumlucaotoekspertiz.com";

const G = "https://lh3.googleusercontent.com/gps-cs-s/";

export const site = {
  name: "Dynobil Kumluca Oto Ekspertiz",
  shortName: "Kumluca Oto Ekspertiz",
  phone: "0553 644 77 43",
  phoneE164: "+905536447743",
  whatsapp: "https://wa.me/905536447743?text=Merhaba%2C%20ekspertiz%20randevusu%20almak%20istiyorum.",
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
  hours: "Pazartesi – Cumartesi: 08:00 – 19:00",
  rating: { value: "4,9", count: 93 },
  areas: ["Kumluca Merkez", "Finike", "Demre", "Mavikent", "Beykonak", "Adrasan", "Sahilkent", "Hasyurt", "Sarıcasu", "Karşıyaka"],
};

export const gallery = [
  { src: G + "ANWiy9RE6446DRiRYIpn-o5Mdk_ZuDcu5N6moeP5fIK0gsswFJelb0HM6ybLIJYLo0TIYa6yV7dkoOWdlRmkBjOjKLTF0gLX3WOPAlf1vPZWf2FPCxk54id5D5fCYy0krgXvTDXPiHZc=w1600", alt: "Kumluca oto ekspertiz Dynobil bayi dış görünüm", cls: "g--wide" },
  { src: G + "ANWiy9T6CGQCE8sEd7etwgu9ayznPd7eY3J4i9a4krJI2jYKpDOHaQIdCs13cU0QfroqDBcaNdQbmGZTjl8kG3oLQ_LwSU-dnH3-uDE76SAVFV7_E97MV7DhS6gGPn47dwid4ARo_o-H=w1000", alt: "Dynobil Kumluca ekspertiz test alanı", cls: "g--tall" },
  { src: G + "ANWiy9ThG9Y8GLLeEuV4M6Uly6yMC7DH7eZpx65qgQbmsM2VUGB3Qxbjj31KOQXI1Z4BI1hBZ2dQVflChGw8pRYUEp48VG_mcfB92Er9076dl_EkmFO0kk8TBiPVqwJpcYcT7Dq3KEE=w1000", alt: "Kumluca araç ekspertiz lift ve alt takım kontrolü", cls: "g--tall" },
  { src: G + "ANWiy9Qvyd-fUPdA_8iOSY7Uk3WRY_doLxdMqZkaM0-5bD9FNKmfxrNgIBf91YcPRf4ns3nL3vW7opGtwg-4vS9PCKQuqNdN9v7YmyACmLnLu90kHu1_C5wK0w-uFLSOazHk2ToTUA1gVw=w1000", alt: "Dyno test cihazı ile motor performans ölçümü Kumluca", cls: "" },
  { src: G + "ANWiy9TEYQME6U6u0YkLDXjQo4qRKkcjiT1SLvnk8wkjNdCshNA062TtWzo5pBLbqht-ujiHIpEqEx-6D7vau8VJfaBij_WZu0HwB2EG7smPvKzIe_BGWPftLXKrc8MSp84G61RdZKkT-4S6yQ4N=w1000", alt: "Dynobil Kumluca oto ekspertiz atölye", cls: "" },
  { src: G + "ANWiy9TsL6YRnSY5MTj_UgoNuC9etjJcRQ6XAWlwpwGhMKs5359sKEOa0UESP4cqOf3e26bEDD_ZVEWaJjJU8yeGLL_nNmtUO-5M6QmVumgCOmTP2fLDPQv0OJytMfoEv9bcFlHIbIFF=w1600", alt: "İkinci el araç ekspertizi Kumluca Antalya", cls: "g--wide" },
  { src: G + "ANWiy9TU6pLxUDJ6XaQj7HJXxqg9EslUOolJgLlf84IU7nZeh9_IiKY1CIX7-_l5mngfIrVqyu-N8m5W8YafBZs4htFqEVWSIsSmxm7THx0h50-LEDybrQ_PuFKyqWXjK4uGkU7bfJdC9kBXqVU=w1000", alt: "Kaporta boya ölçümü Kumluca ekspertiz", cls: "" },
  { src: G + "ANWiy9Q-ehyNgzGcuquNf5Bs5RlDRphSRmO1qmToIfvpObN604AJWNNQambeSEoTRDDVZlVUiE2Z1lcvYq0DFP63kpOkpSsT7sYIxuCjl-e3oXR3OPV_b7nPsA9uqDWv5stjOg9oQoDa=w1000", alt: "Dynobil Kumluca bayi ekspertiz hizmeti", cls: "" },
];

export const featureImage =
  G + "ANWiy9QMtn8Q0f9TwNdJks97BluzNLKLoz90lAxOm0a80L4VY53gYwQsDKlv1JEl1Ncvd2z6EA93T_8UMJctdi1MBVcGlff-jiTBij7Z4F9kQkGs55gr3IiAL2fXdL-9owLXMCLsbjVue0sFtYIv=w1400";

export const services = [
  { title: "Dyno Motor Performans Testi", text: "Aracın beygir gücünü ve torkunu yük altında ölçüyor, motor ve şanzımanın gerçek performansını ortaya koyuyoruz.", icon: "dyno" },
  { title: "Kaporta & Boya Analizi", text: "Boya kalınlığını parça parça ölçüyor; lokal boya, değişen parça ve onarım izlerini tek tek raporluyoruz.", icon: "body" },
  { title: "Alt Takım & Lift Kontrolü", text: "Aracı liftle kaldırıp şasi, alt takım, egzoz, yağ kaçağı ve darbe izlerini usta gözüyle inceliyoruz.", icon: "lift" },
  { title: "Fren, Süspansiyon & Yanal Kayma", text: "Fren performansı, amortisör verimi ve rot-balans kaynaklı yanal kaymayı test cihazlarında ölçüyoruz.", icon: "brake" },
  { title: "OBD Arıza Tespiti", text: "Beyin ve elektronik sistemlerdeki kayıtlı / silinmiş arıza kodlarını cihazla okuyup raporumuza ekliyoruz.", icon: "obd" },
  { title: "Detaylı Ekspertiz Raporu", text: "Tüm test sonuçları yazılı ve görsel raporla teslim edilir; uzmanımız raporu size tek tek anlatır.", icon: "report" },
] as const;

export const steps = [
  { title: "Randevu", text: "Bizi arayın ya da WhatsApp'tan yazın, size uygun saati ayarlayalım." },
  { title: "Araç Kabul", text: "Aracı Kumluca bayimize getirin; alıcı ve satıcı süreci birlikte izleyebilir." },
  { title: "Cihazlı Testler", text: "Dyno, lift, fren-süspansiyon, boya ölçümü ve OBD testleri yapılır." },
  { title: "Rapor & Açıklama", text: "Ortalama 45–60 dakikada raporunuz hazır; uzmanımız sonuçları anlatır." },
];

export const reviews = [
  { text: "İşlerini gerçekten titizlikle ve büyük bir özveriyle yapıyorlar. Araçla ilgili her detayı en ince ayrıntısına kadar kontrol ediyorlar.", who: "Deniz Y." },
  { text: "Personelin hem alıcı hem de satıcı ile diyalogları mütevazı ve tarafsız. Olması gerektiği gibi.", who: "Kemal K." },
  { text: "Aracımda söylenenin dışında şeyler çıktı; hepsini tek tek bulup raporlu şekilde önüme koydular. Herkese tavsiye ediyorum.", who: "Baran A." },
];

export const faqs = [
  { q: "Kumluca'da oto ekspertiz nerede yaptırılır?", a: "Dynobil Kumluca Oto Ekspertiz, Meydan Mahallesi Ahmet Ali Ağa Bulvarı No:77, Kumluca / Antalya adresinde pazartesi–cumartesi 08:00–19:00 arasında hizmet verir." },
  { q: "Oto ekspertiz ne kadar sürer?", a: "Seçilen pakete ve aracın durumuna göre ortalama 45 dakika ile 1 saat arasında tamamlanır." },
  { q: "Kumluca oto ekspertiz fiyatları ne kadar?", a: "Fiyat, seçtiğiniz paketin kapsamına göre değişir. Güncel paket fiyatları için 0553 644 77 43 numarasını arayabilir veya WhatsApp'tan yazabilirsiniz." },
  { q: "Ekspertiz ücretini kim öder?", a: "Genellikle aracın durumunu öğrenmek isteyen alıcı öder; ancak alıcı ve satıcı kendi aralarında farklı şekilde anlaşabilir." },
  { q: "Dyno testi nedir, neden önemli?", a: "Dyno testi aracın motor gücünü ve torkunu yük altında ölçer. Kağıt üstündeki değerle gerçek performans arasındaki fark, motor ve aktarma organlarında gizli bir sorun olup olmadığını gösterir." },
  { q: "Finike ve Demre'den gelen araçlara hizmet veriyor musunuz?", a: "Evet. Finike, Demre, Mavikent, Beykonak, Adrasan ve çevresinden gelen tüm araçlara Kumluca bayimizde ekspertiz hizmeti veriyoruz." },
];

/** Kaydırmalı "canlı ekspertiz" bölümündeki kontrol noktaları (x/y: araç çizimindeki konum, %) */
export const inspection = [
  { key: "dyno", label: "Motor & Dyno", title: "Motor gücü yük altında ölçülür", text: "Aracı dyno test cihazına bağlıyor, beygir ve torku gerçek yol yükünde ölçüyoruz. Fabrika değerinden sapma, motor ya da şanzımandaki gizli sorunun ilk işaretidir.", metric: "HP · Nm", x: 86.5, y: 54 },
  { key: "boya", label: "Kaporta & Boya", title: "Boya kalınlığı parça parça okunur", text: "Her panelde mikron ölçümü yapıyor; orijinal, lokal boyalı, tam boyalı ve değişen parçaları renk kodlu bir şemayla raporluyoruz.", metric: "µm", x: 53, y: 22 },
  { key: "obd", label: "Elektronik & OBD", title: "Beyin ve sensörler taranır", text: "OBD cihazıyla motor beyni, ABS, hava yastığı ve diğer modüllerdeki kayıtlı ya da silinmiş arıza kodlarını okuyoruz.", metric: "DTC", x: 66, y: 39 },
  { key: "fren", label: "Fren", title: "Fren kuvveti ve dengesi test edilir", text: "Ön ve arka akslarda fren kuvvetini, sağ-sol dengesizliğini ve el freni verimini test cihazında ölçüyoruz.", metric: "kN · %", x: 77.5, y: 77 },
  { key: "suspansiyon", label: "Süspansiyon & Yanal Kayma", title: "Amortisör ve rot-balans kontrol edilir", text: "Amortisör verimi ile yanal kayma değerini ölçüyor; lastiklerin düzgün basıp basmadığını, yürüyen aksamın sağlığını görüyoruz.", metric: "% · m/km", x: 23.8, y: 77 },
  { key: "alt", label: "Alt Takım & Şasi", title: "Araç liftte, alt takım göz önünde", text: "Liftle kaldırdığımız araçta şasi, travers, egzoz, yağ kaçağı, darbe ve kaynak izlerini usta gözüyle tek tek inceliyoruz.", metric: "Lift", x: 50, y: 86 },
];

export const comparison = {
  without: [
    "Kazalı, değişenli parçalar gözden kaçar",
    "Motor ve şanzıman sorunu sonradan çıkar",
    "Silinmiş arıza kodları görünmez",
    "Pazarlıkta elinizde belge yoktur",
    "Sürpriz masraflar aylar sonra kapıyı çalar",
  ],
  with: [
    "Her panelin boya / değişen durumu raporlu",
    "Dyno ile motor gücü gerçek yükte ölçülür",
    "OBD ile beyin ve sensör kayıtları okunur",
    "Belgeli rapor pazarlıkta elinizi güçlendirir",
    "Aracı bilerek alır, gönül rahatlığıyla binersiniz",
  ],
};
