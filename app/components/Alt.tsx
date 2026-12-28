import Link from "next/link";
import { ISLETME } from "../data/isletme";

export default function Alt() {
  return (
    <footer className="alt">
      <div className="alt-ic">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/beyaz-720.webp" alt="Emre Pide, İbrahim ustanın yeri" width={614} height={720} loading="lazy" />
        <div>
          <h2>Adres</h2>
          <p>{ISLETME.adres}</p>
          <a href={ISLETME.harita}>Yol tarifi</a>
        </div>
        <div>
          <h2>Sipariş</h2>
          <a href={ISLETME.telefonBagi}>{ISLETME.telefon}</a>
          <a href={ISLETME.whatsapp}>WhatsApp</a>
          <p>
            Her gün {ISLETME.acilis} – {ISLETME.kapanis}
          </p>
        </div>
        <div>
          <h2>Sayfalar</h2>
          <Link href="/lezzetler">Menü ve fiyatlar</Link>
          <Link href="/hikaye">Hikâye</Link>
          <Link href="/iletisim">İletişim</Link>
        </div>
        <div>
          <h2>Bizi izleyin</h2>
          <a href={ISLETME.instagram}>Instagram</a>
          <a href={ISLETME.facebook}>Facebook</a>
        </div>
      </div>
      <p className="alt-son">
        <span>© {new Date().getFullYear()} Emre Pide Salonu</span>
        <a href="https://fanussoft.com">Web tasarım: fanussoft</a>
      </p>
    </footer>
  );
}

/** Telefonda başparmağın altında duran üç iş */
export function AltCubuk() {
  return (
    <div className="cubuk">
      <Link href="/lezzetler">Menü</Link>
      <a href={ISLETME.telefonBagi}>Ara</a>
      <a href={ISLETME.harita}>Yol tarifi</a>
    </div>
  );
}
