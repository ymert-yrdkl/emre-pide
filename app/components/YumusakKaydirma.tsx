"use client";

import { useEffect } from "react";

/** Fareyle kaydırmayı yumuşatır (Lenis). Telefonda ve hareket azaltmada tarayıcının kendi kaydırması kalır. */
export default function YumusakKaydirma() {
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) return;
    let kapat = () => {};
    const kur = async () => {
      const { default: Lenis } = await import("lenis");
      const lenis = new Lenis({ lerp: 0.09, anchors: true, autoRaf: true, stopInertiaOnNavigate: true });
      kapat = () => lenis.destroy();
    };
    // Paket ilk fare hareketinde iner, sayfanın açılışına yük olmaz.
    window.addEventListener("pointermove", kur, { once: true });
    return () => {
      window.removeEventListener("pointermove", kur);
      kapat();
    };
  }, []);
  return null;
}
