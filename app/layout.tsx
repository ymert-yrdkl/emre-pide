import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Alt, { AltCubuk } from "./components/Alt";
import Ust from "./components/Ust";
import YumusakKaydirma from "./components/YumusakKaydirma";
import { ISLETME } from "./data/isletme";
import "./globals.css";

const bevan = localFont({ src: "./yazitipi/bevan.woff2", variable: "--f-bevan", adjustFontFallback: false, fallback: ["Rockwell", "Georgia", "serif"] });
const barlow = localFont({
  src: [
    { path: "./yazitipi/barlow-500.woff2", weight: "500" },
    { path: "./yazitipi/barlow-600.woff2", weight: "600" },
  ],
  variable: "--f-barlow",
});

const aciklama =
  "Düzce Azmimilli'de taş fırın pide: 36 çeşit pide, Trabzon pidesi, lahmacun ve kiremit yemekleri. Menü, güncel fiyatlar, adres ve sipariş: 0380 524 57 01.";

export const metadata: Metadata = {
  metadataBase: new URL(ISLETME.site),
  title: { template: "%s | Emre Pide Düzce", default: "Emre Pide Salonu | Düzce'de taş fırın pide" },
  description: aciklama,
  openGraph: { siteName: ISLETME.ad, locale: "tr_TR", type: "website", images: [{ url: "/paylasim.jpg", width: 1200, height: 630, alt: "Emre Pide'nin pideleri" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#1a1513" };

const isletmeVerisi = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${ISLETME.site}/#isletme`,
  name: ISLETME.ad,
  url: ISLETME.site,
  image: `${ISLETME.site}/paylasim.jpg`,
  logo: `${ISLETME.site}/images/logo.svg`,
  telephone: "+903805245701",
  servesCuisine: ["Pide", "Lahmacun", "Türk mutfağı"],
  priceRange: "₺₺",
  menu: `${ISLETME.site}/lezzetler`,
  hasMap: ISLETME.harita,
  address: { "@type": "PostalAddress", streetAddress: "Azmimilli, Serhat Sk.", postalCode: "81020", addressLocality: "Düzce", addressCountry: "TR" },
  geo: { "@type": "GeoCoordinates", latitude: 40.837344, longitude: 31.153405 },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "11:00",
    closes: "00:00",
  },
  sameAs: [ISLETME.instagram, ISLETME.facebook],
};

export default function KokDuzen({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${bevan.variable} ${barlow.variable}`}>
      <body>
        <a className="atla" href="#icerik">
          İçeriğe geç
        </a>
        <Ust />
        <main id="icerik">{children}</main>
        <Alt />
        <AltCubuk />
        <YumusakKaydirma />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(isletmeVerisi) }} />
      </body>
    </html>
  );
}
