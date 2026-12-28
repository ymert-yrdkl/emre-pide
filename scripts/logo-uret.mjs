// Logonun beyaz ve kırmızı küçük boyları, sekme simgesi ve menüye yüklenen hâli
import { mkdirSync, readFileSync } from "node:fs";
import sharp from "sharp";
const svg = readFileSync("public/images/logo.svg", "utf8");
const beyaz = Buffer.from(svg.replaceAll(/#cf103a/gi, "#ffffff"));
const ciz = (k, g) => sharp(k, { density: 150 }).resize({ height: g });
mkdirSync("public/logo", { recursive: true });
for (const [ad, k] of [["beyaz", beyaz], ["kirmizi", Buffer.from(svg)]]) {
  await ciz(k, 180).webp({ quality: 90 }).toFile(`public/logo/${ad}-180.webp`);
  await ciz(k, 720).webp({ quality: 88 }).toFile(`public/logo/${ad}-720.webp`);
}
const kare = async (k, zemin, en, ic, cikti) =>
  sharp({ create: { width: en, height: en, channels: 4, background: zemin } })
    .composite([{ input: await ciz(k, ic).png().toBuffer(), gravity: "centre" }]).png().toFile(cikti);
await kare(Buffer.from(svg), "#ffffff", 800, 680, "kaynak/menu/logo.png");
// Sekmede okunan tek parça: aşçı şapkası (logonun üst yarısı)
const tam = await ciz(beyaz, 1174).png().toBuffer(); // 1001 x 1174
const sapka = await sharp(tam).extract({ left: 210, top: 0, width: 700, height: 628 }).resize({ height: 500 }).png().toBuffer();
for (const [en, ad] of [[192, "app/icon.png"], [180, "app/apple-icon.png"]]) {
  const ic = await sharp(sapka).resize({ height: Math.round(en * 0.7) }).toBuffer();
  await sharp({ create: { width: en, height: en, channels: 4, background: "#cf103a" } }).composite([{ input: ic, gravity: "centre" }]).png().toFile(ad);
}
