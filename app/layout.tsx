import type { Metadata, Viewport } from "next";
// Fontlar paket olarak gömülü (Google Fonts'a istek yok → daha hızlı, KVKK dostu)
import "@fontsource-variable/saira";
import "@fontsource-variable/manrope";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

const title = "Kumluca Oto Ekspertiz | Dynobil Kumluca Yetkili Bayi – Antalya";
const description =
  "Kumluca oto ekspertiz için Dynobil Kumluca yetkili bayi: dyno motor testi, kaporta-boya, alt takım, fren-süspansiyon ve OBD arıza tespiti. Google'da 4,9★. Randevu: 0553 644 77 43.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Kumluca Oto Ekspertiz" },
  description,
  applicationName: site.name,
  keywords: [
    "kumluca oto ekspertiz",
    "kumluca ekspertiz",
    "dynobil kumluca",
    "kumluca araç ekspertiz",
    "kumluca dyno test",
    "finike oto ekspertiz",
    "demre oto ekspertiz",
    "antalya kumluca ekspertiz",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: site.name,
    title: "Kumluca Oto Ekspertiz | Dynobil Kumluca Yetkili Bayi",
    description:
      "İkinci el aracınızı almadan önce Kumluca'da cihazlı, tarafsız ve raporlu ekspertiz. Dyno test, alt takım, kaporta-boya.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Dynobil Kumluca Oto Ekspertiz" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  formatDetection: { telephone: true },
  other: {
    "geo.region": "TR-07",
    "geo.placename": "Kumluca, Antalya",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        {/* JS açıksa animasyon başlangıç durumları uygulanır; JS kapalıysa içerik hep görünür */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://lh3.googleusercontent.com" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
