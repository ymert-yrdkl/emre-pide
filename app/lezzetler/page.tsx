import type { Metadata } from "next";
import { Kare, Pide } from "../components/Foto";
import { MENU, type Urun } from "../data/menu";

export const metadata: Metadata = {
  title: "Menü ve fiyatlar",
  description: "Emre Pide menüsü ve güncel fiyatları: 36 çeşit pide, Trabzon pidesi, kiremitte köfte, lahmacun, tatlılar ve içecekler. Düzce Azmimilli, 0380 524 57 01.",
  alternates: { canonical: "/lezzetler" },
};

function Fiyat({ u }: { u: Urun }) {
  return (
    <span className="u-fiyat">
      {u.fiyat} ₺{u.buyuk && <i>1,5 porsiyon {u.buyuk} ₺</i>}
    </span>
  );
}

export default function Lezzetler() {
  const veri = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Emre Pide menüsü",
    inLanguage: "tr",
    hasMenuSection: MENU.map((k) => ({
      "@type": "MenuSection",
      name: k.ad,
      hasMenuItem: k.urunler.map((u) => ({
        "@type": "MenuItem",
        name: u.ad,
        ...(u.aciklama && { description: u.aciklama }),
        ...(u.foto && { image: `https://emrepide.com.tr/tabak/${u.foto}.webp` }),
        offers: [u.fiyat, u.buyuk].filter(Boolean).map((f, i) => ({ "@type": "Offer", price: f, priceCurrency: "TRY", ...(u.buyuk && { name: i ? "1,5 porsiyon" : "1 porsiyon" }) })),
      })),
    })),
  };
  return (
    <div className="menu">
      <div className="menu-bas">
        <div className="menu-pide">
          <Pide ad="tam-karisik-pide" alt="" sizes="(min-width: 900px) 56vw, 340px" once />
        </div>
        <h1>Menü</h1>
        <p>Pidelerde ilk fiyat 1 porsiyon içindir.</p>
      </div>
      <nav className="menu-sekme" aria-label="Menü bölümleri">
        {MENU.map((k) => (
          <a key={k.kod} href={`#${k.kod}`}>
            {k.ad}
          </a>
        ))}
      </nav>
      {MENU.map((k) => {
        const fotolu = k.urunler.filter((u) => u.foto);
        const sade = k.urunler.filter((u) => !u.foto);
        return (
          <section key={k.kod} id={k.kod}>
            <h2>{k.ad}</h2>
            {fotolu.length > 0 && (
              <ul className="tabaklar">
                {fotolu.map((u) => (
                  <li key={u.ad}>
                    <Kare ad={u.foto!} alt={u.ad} />
                    <h3>{u.ad}</h3>
                    <Fiyat u={u} />
                  </li>
                ))}
              </ul>
            )}
            {sade.length > 0 && (
              <ul className="sade">
                {sade.map((u) => (
                  <li key={u.ad}>
                    <h3>{u.ad}</h3>
                    <Fiyat u={u} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(veri) }} />
    </div>
  );
}
