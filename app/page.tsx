import type { Metadata } from "next";
import Link from "next/link";
import { Pide, Tabak } from "./components/Foto";
import HamurSahnesi from "./components/HamurSahnesi";
import { ISLETME, SORULAR } from "./data/isletme";
import { MENU, urunBul } from "./data/menu";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const SOZ = "25 yılı aşkın süredir aynı işi yapıyoruz. Hamur her gün yoğrulur, harç sabah hazırlanır, pide siz söyleyince fırına girer.";

// İki sıra, ters yöne kayar
const SIRALAR = [
  ["Kuşbaşılı Kaşarlı Pide", "Pastırmalı Pide", "Bafra Pidesi", "Tam Karışık Pide", "Tavuklu Pide", "Kavurmalı Kaşarlı Pide"],
  ["Et Dönerli Pide", "Kuşbaşılı Yumurtalı Pide", "Çıtır Kıymalı Kaşarlı Pide", "Kaşarlı Yumurtalı Pide", "Tavuk Döner Kaşarlı Pide", "Kavurmalı Pide"],
].map((s) => s.map(urunBul));

const trabzon = urunBul("Trabzon Pidesi");
const kiremit = MENU.find((k) => k.kod === "kiremit")!;
const pideSayisi = MENU.find((k) => k.kod === "pideler")!.urunler.length;

export default function AnaSayfa() {
  const sorular = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SORULAR.map((x) => ({ "@type": "Question", name: x.s, acceptedAnswer: { "@type": "Answer", text: x.c } })),
  };
  return (
    <>
      <HamurSahnesi />

      <section className="soz">
        <p>
          {SOZ.split(" ").map((k, i, d) => (
            <span key={i} style={{ "--k": i / d.length } as React.CSSProperties}>
              {k}{" "}
            </span>
          ))}
        </p>
        <Link className="ok" href="/hikaye">
          İbrahim ustanın yeri
        </Link>
      </section>

      <section className="cesit">
        <div className="cesit-bas">
          <h2>
            {pideSayisi} çeşit pide
          </h2>
          <Link className="dugme" href="/lezzetler">
            Menü ve fiyatlar
          </Link>
        </div>
        {SIRALAR.map((sira, n) => (
          <ul className="serit" key={n}>
            {sira.map((u) => (
              <li key={u.ad}>
                <Pide ad={u.foto!} alt="" sizes="(min-width: 900px) 34vw, 270px" />
                <b>{u.ad}</b>
                <span>{u.fiyat} ₺</span>
              </li>
            ))}
          </ul>
        ))}
      </section>

      <section className="trabzon">
        <div className="trabzon-tabak">
          <Tabak ad="trabzon-pide" alt="Trabzon pidesi: kuşbaşı et, yumurta" sizes="(min-width: 900px) 66vw, 480px" />
        </div>
        <div className="trabzon-yazi">
          <h2>
            Trabzon <br />
            pidesi
          </h2>
          <p>Kuşbaşı et, ortasında yumurta, üstünde tereyağı. Karadeniz usulü, yuvarlak ve kapalı kenarlı.</p>
          <p className="fiyat">
            {trabzon.fiyat} ₺ <i>1,5 porsiyon {trabzon.buyuk} ₺</i>
          </p>
        </div>
      </section>

      <section className="kiremit">
        <h2>Kiremit</h2>
        <div className="kiremit-tabaklar">
          <Tabak ad="kiremit-kusbasi" alt="Kiremitte kuşbaşı" en={1400} boy={1402} sizes="(min-width: 900px) 34vw, 60vw" />
          <Tabak ad="kiremit-kofte" alt="Kiremitte köfte" en={1400} boy={1340} sizes="(min-width: 900px) 42vw, 80vw" />
          <Tabak ad="kiremit-sucuk" alt="Kiremitte sucuk" en={1400} boy={1403} sizes="(min-width: 900px) 34vw, 60vw" />
        </div>
        <ul>
          {kiremit.urunler.map((u) => (
            <li key={u.ad}>
              <b>{u.ad.replace("Kiremitte ", "")}</b> <span>{u.fiyat} ₺</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="gel">
        <div className="gel-bas">
          <h2>Fırın sıcak.</h2>
          <a className="gel-tel" href={ISLETME.telefonBagi}>
            {ISLETME.telefon}
          </a>
        </div>
        <div className="gel-ara">
          <p>
            Her gün {ISLETME.acilis} – {ISLETME.kapanis}. Düzce merkeze ve çevresine paket servis.
          </p>
          <p className="gel-dugmeler">
            <a className="dugme" href={ISLETME.whatsapp}>
              WhatsApp&apos;tan yazın
            </a>
            <a className="dugme bos" href={ISLETME.harita}>
              Yol tarifi alın
            </a>
          </p>
          <p className="gel-adres">{ISLETME.adres}</p>
        </div>
        <div className="sorular">
          {SORULAR.map((x) => (
            <details key={x.s} name="soru">
              <summary>{x.s}</summary>
              <p>{x.c}</p>
            </details>
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sorular) }} />
    </>
  );
}
