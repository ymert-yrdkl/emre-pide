// Menüyü menü sistemine (menu.fanussoft.com) panelin kendi uçlarıyla girer: işletme, fotoğraflar, ürünler, fiyatlar.
//   OTURUM=<çerez> node scripts/menu-aktar.mjs http://localhost:3500 [--yayinla]
// Aynı işletme varsa durur, ikinci kez açmaz.
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { MENU } from "../app/data/menu.ts";

const ISLETME = {
  ad: "Emre Pide Salonu",
  slug: "emre-pide",
  tur: "pide",
  vurgu: "#b80f35",
  telefon: "0380 524 57 01",
  whatsapp: "0380 524 57 01",
  instagram: "emre.pide",
  adres: "Azmimilli, Serhat Sk. 81020 Düzce",
  harita: "https://www.google.com/maps/search/?api=1&query=Emre+Pide+Salonu+D%C3%BCzce",
  saat: ["11:00", "00:00"],
};

const kok = process.argv[2].replace(/\/$/, "");
const cerez = `${kok.startsWith("https") ? "__Host-oturum" : "oturum"}=${process.env.OTURUM}`;
async function iste(yontem, yol, govde, ham) {
  const c = await fetch(kok + yol, {
    method: yontem,
    headers: { origin: kok, cookie: cerez, ...(ham ? {} : { "content-type": "application/json" }) },
    body: ham ?? (govde ? JSON.stringify(govde) : undefined),
    signal: AbortSignal.timeout(60_000),
  });
  const y = await c.json().catch(() => ({}));
  if (!c.ok) throw new Error(`${yontem} ${yol}: ${c.status} ${JSON.stringify(y)}`);
  return y;
}
const var_ = await fetch(`${kok}/m/${ISLETME.slug}`, { redirect: "manual" });
if (var_.status !== 404) throw new Error(`/m/${ISLETME.slug} zaten var (${var_.status})`);

const { kod } = await iste("POST", "/api/panel", { ad: ISLETME.ad, tur: ISLETME.tur, vurgu: ISLETME.vurgu, baslangic: "bos" });
const P = `/api/panel/${kod}`;
async function yukle(yol, tur) {
  const veri = await readFile(yol);
  const { id, parca } = await iste("POST", `${P}/medya`, { tur, ad: yol.split("/").pop(), boyut: veri.length });
  for (let k = 0; k < veri.length; k += parca) await iste("PATCH", `${P}/medya/${id}?konum=${k}`, null, veri.subarray(k, k + parca));
  return id;
}
const fotolar = [...new Set(MENU.flatMap((k) => k.urunler.map((u) => u.foto)).filter(Boolean))];
const foto = {};
for (let i = 0; i < fotolar.length; i += 4)
  await Promise.all(fotolar.slice(i, i + 4).map(async (f) => (foto[f] = await yukle(`kaynak/menu/${f}.jpg`, "gorsel"))));
const [logoId, kapakId] = await Promise.all([yukle("kaynak/menu/logo.png", "logo"), yukle("kaynak/menu/kapak.jpg", "kapak")]);

await iste("PATCH", P, {
  logoId, kapakId, diller: ["tr", "en"],
  bilgi: {
    telefon: ISLETME.telefon, whatsapp: ISLETME.whatsapp, instagram: ISLETME.instagram, adres: ISLETME.adres, harita: ISLETME.harita,
    saatler: Object.fromEntries("1234567".split("").map((g) => [g, [ISLETME.saat]])),
  },
});
let say = 0;
for (const k of MENU) {
  const kategoriId = randomUUID();
  await iste("POST", `${P}/kategori`, { id: kategoriId, ad: k.ad, dil: { en: { ad: k.en } } });
  for (const u of k.urunler) {
    await iste("POST", `${P}/urun`, {
      id: randomUUID(), kategoriId, ad: u.ad, aciklama: u.aciklama ?? "", fiyat: u.buyuk ? null : u.fiyat * 100,
      secenekler: u.buyuk ? [
        { ad: "1 porsiyon", fiyat: u.fiyat * 100, dil: { en: { ad: "1 portion" } } },
        { ad: "1,5 porsiyon", fiyat: u.buyuk * 100, dil: { en: { ad: "1.5 portions" } } },
      ] : [],
      gorselId: foto[u.foto] ?? null, onerilen: !!u.oneri,
      dil: { en: { ad: u.en, ...(u.aciklamaEn ? { aciklama: u.aciklamaEn } : {}) } },
    });
    say++;
  }
}
const s = await iste("POST", `${P}/slug`, { slug: ISLETME.slug }).catch((e) => ({ hata: e.message }));
console.log({ kod, say, foto: fotolar.length, slug: s });
if (process.argv.includes("--yayinla")) console.log(await iste("POST", `${P}/yayinla`, { acik: true }));
