"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ISLETME } from "../data/isletme";

const SAYFALAR = [
  ["/lezzetler", "Menü"],
  ["/hikaye", "Hikâye"],
  ["/iletisim", "İletişim"],
];

export default function Ust() {
  const yol = usePathname();
  return (
    <header className="ust">
      <Link href="/" className="ust-logo" aria-label="Emre Pide, ana sayfa">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/beyaz-180.webp" alt="" width={153} height={180} />
      </Link>
      <nav aria-label="Sayfalar">
        {SAYFALAR.map(([href, ad]) => (
          <Link key={href} href={href} aria-current={yol === href ? "page" : undefined}>
            {ad}
          </Link>
        ))}
      </nav>
      <a className="ust-ara" href={ISLETME.telefonBagi}>
        {ISLETME.telefon}
      </a>
    </header>
  );
}
