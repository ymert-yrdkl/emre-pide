"use client";

import { useEffect, useRef, useState } from "react";
import { urunBul } from "../data/menu";
import { Pide } from "./Foto";

/*
  Açılış: hamur yerinde durur, sayfa kaydıkça içi değişir. Hepsi aynı kalıpta çekilmiş gerçek ürün fotoğrafı.
  --p hangi içte olduğumuzu söyler (0, 1, 2…); yeni içi soldan sağa açan kesim yalnız CSS'tedir (.ic).
*/
const ICLER = ["Kaşarlı Yumurtalı Pide", "Kaşarlı Sucuklu Pide", "Kaşarlı Sucuklu Yumurtalı Pide", "Kıymalı Kaşarlı Pide", "Kıymalı Pide", "Kıymalı Yumurtalı Pide"].map(urunBul);
const SON = ICLER.length - 1;

export default function HamurSahnesi() {
  const sahne = useRef<HTMLElement>(null);
  const [secili, setSecili] = useState(0);
  const [hepsi, setHepsi] = useState(false); // öteki fotoğraflar ilk harekette, en geç 4 saniye sonra iner

  useEffect(() => {
    const kok = sahne.current!;
    let bekleyen = 0;
    const olc = () => {
      bekleyen = 0;
      const yol = kok.offsetHeight - window.innerHeight;
      if (yol <= 0) return;
      const ham = Math.min(1, Math.max(0, -kok.getBoundingClientRect().top / yol)) * SON;
      // Her pide biraz bekler, sonra değişir
      const tam = Math.min(SON, Math.floor(ham));
      const ara = Math.min(1, Math.max(0, (ham - tam - 0.3) / 0.55));
      const p = tam + ara * ara * (3 - 2 * ara);
      kok.style.setProperty("--p", p.toFixed(3));
      setSecili(Math.round(p));
    };
    const kaydi = () => {
      if (!bekleyen) bekleyen = requestAnimationFrame(olc);
    };
    olc();
    window.addEventListener("scroll", kaydi, { passive: true });
    window.addEventListener("resize", kaydi);
    const indir = () => setHepsi(true);
    const zaman = setTimeout(indir, 4000);
    const hareket = ["scroll", "pointermove", "pointerdown", "keydown"];
    hareket.forEach((h) => window.addEventListener(h, indir, { once: true, passive: true }));
    return () => {
      window.removeEventListener("scroll", kaydi);
      window.removeEventListener("resize", kaydi);
      cancelAnimationFrame(bekleyen);
      clearTimeout(zaman);
      hareket.forEach((h) => window.removeEventListener(h, indir));
    };
  }, []);

  const sec = (i: number) => {
    const kok = sahne.current!;
    const yol = kok.offsetHeight - window.innerHeight;
    if (yol > 0) window.scrollTo({ top: kok.offsetTop + (yol * i) / SON, behavior: "smooth" });
    else {
      kok.style.setProperty("--p", String(i));
      setSecili(i);
    }
  };

  const u = ICLER[secili];
  return (
    <section className="hamur" ref={sahne} aria-label="Pideler">
      <div className="hamur-sahne">
        <h1>
          <span>Hamuru</span> <span>bizden,</span> <span>içi sizden.</span>
        </h1>
        <div className="hamur-pide">
          {ICLER.map((x, i) =>
            i === 0 || hepsi ? (
              <div className="ic" key={x.ad} style={{ "--i": i } as React.CSSProperties}>
                <Pide ad={x.foto!} alt={i === secili ? x.ad : ""} sizes="(min-width: 900px) 78vw, 340px" once={i === 0} />
              </div>
            ) : null,
          )}
        </div>
        <div className="hamur-alt">
          <p className="hamur-ad" aria-live="polite">
            <b key={u.ad}>{u.ad.replace(" Pide", "")}</b>
            <span>
              {u.fiyat} ₺ <i>1,5 porsiyon {u.buyuk} ₺</i>
            </span>
          </p>
          <div className="hamur-sec" role="group" aria-label="Pidenin içi">
            {ICLER.map((x, i) => (
              <button key={x.ad} type="button" onClick={() => sec(i)} aria-pressed={i === secili} aria-label={x.ad} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
