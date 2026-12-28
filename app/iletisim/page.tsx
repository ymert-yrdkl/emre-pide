import type { Metadata } from "next";
import { ISLETME } from "../data/isletme";

export const metadata: Metadata = {
  title: "İletişim ve yol tarifi",
  description: "Emre Pide Salonu: Azmimilli, Serhat Sk. Düzce. Her gün 11:00 – 00:00. Sipariş 0380 524 57 01, WhatsApp ve yol tarifi.",
  alternates: { canonical: "/iletisim" },
};

const HARITA =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4268.906733844717!2d31.15340494859973!3d40.83734403667689!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x409d7543379f4dab%3A0x9c038e368282536!2sEmre%20Pide%20Salonu!5e0!3m2!1str!2str!4v1772844129924!5m2!1str!2str";

export default function Iletisim() {
  return (
    <div className="iletisim">
      <div className="iletisim-yazi">
        <h1>Sipariş için arayın</h1>
        <a className="gel-tel" href={ISLETME.telefonBagi}>
          {ISLETME.telefon}
        </a>
        <p className="gel-dugmeler">
          <a className="dugme" href={ISLETME.whatsapp}>
            WhatsApp&apos;tan yazın
          </a>
          <a className="dugme bos" href={ISLETME.harita}>
            Yol tarifi alın
          </a>
        </p>
        <dl>
          <dt>Adres</dt>
          <dd>{ISLETME.adres}</dd>
          <dt>Saatler</dt>
          <dd>
            Her gün {ISLETME.acilis} – {ISLETME.kapanis}. Hamur erken biterse daha erken kapatıyoruz.
          </dd>
          <dt>Paket servis</dt>
          <dd>Düzce merkez ve çevresi</dd>
          <dt>Toplu sipariş</dt>
          <dd>Bir gün önceden haber verin</dd>
        </dl>
      </div>
      <iframe src={HARITA} title="Emre Pide Salonu haritada" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div>
  );
}
