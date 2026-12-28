import type { Metadata } from "next";
import Link from "next/link";
import { Yakin } from "../components/Foto";

export const metadata: Metadata = {
  title: "Hikâye",
  description: "Emre Pide, İbrahim ustanın yeri: Düzce Azmimilli'de 25 yılı aşkın taş fırın. Hamur her gün yoğrulur, harç sabah hazırlanır.",
  alternates: { canonical: "/hikaye" },
};

const ADIMLAR = [
  { foto: "hamur", ad: "Hamur", metin: "Her gün yoğrulur. Akşam erken biterse dükkânı da erken kapatırız." },
  { foto: "sucuk", ad: "Harç", metin: "Kıyma, kuşbaşı, sucuk, kaşar. İç harçların hepsi sabah hazırlanır, dünden kalan kullanılmaz." },
  { foto: "yumurta", ad: "Taş fırın", metin: "Hamur sipariş geldikçe açılır, içi konur, fırına girer. Tezgâhta bekleyen pide olmaz." },
  { foto: "kofte", ad: "Sofra", metin: "Pide fırından, kiremit kendi kabında gelir. İkisi de sıcak yenir." },
];

export default function Hikaye() {
  return (
    <div className="hikaye">
      <div className="hikaye-bas">
        <h1>İbrahim ustanın yeri</h1>
        <p>Düzce Azmimilli&apos;de, 25 yılı aşkın süredir aynı taş fırının başındayız. Karadeniz&apos;in pide geleneğini Düzce&apos;de sürdürüyoruz.</p>
      </div>
      <ol>
        {ADIMLAR.map((a, i) => (
          <li key={a.ad}>
            <div className="hikaye-foto">
              <Yakin ad={a.foto} alt="" once={i === 0} />
            </div>
            <div>
              <h2>{a.ad}</h2>
              <p>{a.metin}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link className="dugme" href="/lezzetler">
        Menü ve fiyatlar
      </Link>
    </div>
  );
}
