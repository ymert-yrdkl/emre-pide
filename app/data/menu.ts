// Emre Pide'nin menüsü. Fiyatlar 28 Aralık 2026'da emrepide.com.tr'den alındı (₺).
// Site bu listeyi okur; scripts/menu-aktar.mjs aynı listeyi menü sistemine (menu.fanussoft.com) girer.
export type Urun = {
  ad: string;
  /** Tek fiyat ya da 1 porsiyon */
  fiyat: number;
  /** 1,5 porsiyon */
  buyuk?: number;
  /** public/tabak ve public/pide içindeki fotoğrafın adı */
  foto?: string;
  en: string;
  aciklama?: string;
  aciklamaEn?: string;
  /** Menüde "Ustanın önerileri" şeridinde durur */
  oneri?: boolean;
};
export type Kategori = { kod: string; ad: string; en: string; urunler: Urun[] };

export const MENU: Kategori[] = [
  {
    kod: "pideler",
    ad: "Pideler",
    en: "Pide",
    urunler: [
      { ad: "Kıymalı Pide", fiyat: 200, buyuk: 300, foto: "kiymali", en: "Pide with minced meat", oneri: true },
      { ad: "Kıymalı Yumurtalı Pide", fiyat: 220, buyuk: 320, foto: "kiymali-yumurtali", en: "Pide with minced meat and egg" },
      { ad: "Kıymalı Kaşarlı Pide", fiyat: 220, buyuk: 330, foto: "kiymali-kasarli", en: "Pide with minced meat and cheese" },
      { ad: "Kuşbaşılı Pide", fiyat: 220, buyuk: 330, en: "Pide with diced meat" },
      { ad: "Kuşbaşılı Yumurtalı Pide", fiyat: 240, buyuk: 350, foto: "kusbasi-yumurtali", en: "Pide with diced meat and egg" },
      { ad: "Kuşbaşılı Kaşarlı Pide", fiyat: 240, buyuk: 350, foto: "kusbasi-kasarli", en: "Pide with diced meat and cheese", oneri: true },
      { ad: "Kaşarlı Pide", fiyat: 220, buyuk: 330, foto: "kasarli", en: "Cheese pide" },
      { ad: "Kaşarlı Yumurtalı Pide", fiyat: 240, buyuk: 350, foto: "kasarli-yumurtali", en: "Pide with cheese and egg" },
      { ad: "Kaşarlı Sosisli Pide", fiyat: 250, buyuk: 375, en: "Pide with cheese and sausage" },
      { ad: "Kaşarlı Sebzeli Pide", fiyat: 220, buyuk: 330, en: "Pide with cheese and vegetables" },
      { ad: "Kaşarlı Mantarlı Pide", fiyat: 240, buyuk: 360, en: "Pide with cheese and mushrooms" },
      { ad: "Kaşarlı Sucuklu Pide", fiyat: 250, buyuk: 375, foto: "kasarli-sucuklu", en: "Pide with cheese and sucuk" },
      { ad: "Kaşarlı Sucuklu Yumurtalı Pide", fiyat: 270, buyuk: 395, foto: "sucuklu-kasarli-yumurtali", en: "Pide with cheese, sucuk and egg" },
      { ad: "Kavurmalı Pide", fiyat: 350, buyuk: 525, foto: "kavurmali-pide", en: "Pide with kavurma (slow-cooked meat)", oneri: true },
      { ad: "Kavurmalı Kaşarlı Pide", fiyat: 370, buyuk: 555, foto: "kavurmali-kasarli", en: "Pide with kavurma and cheese" },
      { ad: "Pastırmalı Pide", fiyat: 370, buyuk: 555, foto: "pastirmali", en: "Pide with pastırma (cured beef)" },
      { ad: "Pastırmalı Kaşarlı Pide", fiyat: 390, buyuk: 585, foto: "pastirma-kasar", en: "Pide with pastırma and cheese" },
      { ad: "Bafra Pidesi", fiyat: 250, buyuk: 375, foto: "bafra-pidesi", en: "Bafra pide (closed)" },
      { ad: "Ton Balıklı Pide", fiyat: 250, buyuk: 375, en: "Pide with tuna" },
      { ad: "Tavuklu Pide", fiyat: 180, buyuk: 270, foto: "tavuklu-pide", en: "Pide with chicken" },
      { ad: "Tavuklu Kaşarlı Pide", fiyat: 200, buyuk: 300, foto: "tavuklu-kasarli", en: "Pide with chicken and cheese" },
      { ad: "Tavuk Dönerli Pide", fiyat: 180, buyuk: 270, foto: "kasarli-tavuk-donerli-pide", en: "Pide with chicken döner" },
      { ad: "Tavuk Döner Kaşarlı Pide", fiyat: 200, buyuk: 300, foto: "tavuk-donerli-kasarli-pide", en: "Pide with chicken döner and cheese" },
      { ad: "Et Dönerli Pide", fiyat: 350, buyuk: 525, foto: "et-donerli", en: "Pide with beef döner" },
      { ad: "Et Döner Kaşarlı Pide", fiyat: 370, buyuk: 555, foto: "et-donerli-kasarli", en: "Pide with beef döner and cheese" },
      { ad: "Emre Pide Special", fiyat: 220, buyuk: 330, en: "Emre Pide Special" },
      { ad: "Ispanaklı Pide", fiyat: 160, buyuk: 240, en: "Pide with spinach" },
      { ad: "Ispanaklı Kaşarlı Pide", fiyat: 180, buyuk: 270, en: "Pide with spinach and cheese" },
      { ad: "Beyaz Peynirli Pide", fiyat: 220, buyuk: 330, en: "Pide with white cheese" },
      { ad: "Patatesli Pide", fiyat: 160, buyuk: 240, en: "Pide with potato" },
      { ad: "Pizza", fiyat: 300, buyuk: 450, en: "Pizza" },
      { ad: "Trabzon Pidesi", fiyat: 300, buyuk: 450, foto: "trabzon-pide", en: "Trabzon pide", aciklama: "Kuşbaşı et, yumurta ve tereyağı.", aciklamaEn: "Diced meat, egg and butter.", oneri: true },
      { ad: "Trabzon Yağlısı", fiyat: 300, buyuk: 450, en: "Trabzon yağlısı (buttered pide)" },
      { ad: "Çıtır Kıymalı Pide", fiyat: 220, buyuk: 330, en: "Crispy pide with minced meat" },
      { ad: "Çıtır Kıymalı Kaşarlı Pide", fiyat: 240, buyuk: 360, foto: "citir-kiyma-kasar", en: "Crispy pide with minced meat and cheese" },
      { ad: "Tam Karışık Pide", fiyat: 300, buyuk: 450, foto: "tam-karisik-pide", en: "Mixed pide with everything", oneri: true },
    ],
  },
  {
    kod: "kiremit",
    ad: "Kiremit",
    en: "Baked in clay dishes",
    urunler: [
      { ad: "Kiremitte Köfte", fiyat: 350, foto: "kiremit-kofte", en: "Meatballs in a clay dish", oneri: true },
      { ad: "Kiremitte Kuşbaşı", fiyat: 350, foto: "kiremit-kusbasi", en: "Diced meat in a clay dish" },
      { ad: "Kiremitte Sucuk", fiyat: 300, foto: "kiremit-sucuk", en: "Sucuk in a clay dish" },
      { ad: "Kiremitte Kanat", fiyat: 350, en: "Chicken wings in a clay dish" },
      { ad: "Kiremitte Tavuk", fiyat: 300, foto: "kiremit-tavuk", en: "Chicken in a clay dish" },
    ],
  },
  {
    kod: "lahmacun",
    ad: "Lahmacun",
    en: "Lahmacun",
    urunler: [
      { ad: "Lahmacun", fiyat: 110, en: "Lahmacun" },
      { ad: "Kaşarlı Lahmacun", fiyat: 120, en: "Lahmacun with cheese" },
      { ad: "Cevizli Lahmacun", fiyat: 130, en: "Lahmacun with walnuts" },
    ],
  },
  {
    kod: "tatlilar",
    ad: "Tatlılar",
    en: "Desserts",
    urunler: [
      { ad: "Profiterol", fiyat: 70, en: "Profiteroles" },
      { ad: "Supangle", fiyat: 70, en: "Supangle (chocolate pudding)" },
      { ad: "Kazandibi", fiyat: 70, en: "Kazandibi (caramelised milk pudding)" },
      { ad: "Çikolatalı Pide", fiyat: 200, en: "Chocolate pide" },
      { ad: "Çikolatalı Cevizli Pide", fiyat: 230, en: "Chocolate and walnut pide" },
    ],
  },
  {
    kod: "icecekler",
    ad: "İçecekler",
    en: "Drinks",
    urunler: [
      { ad: "Ayran (Büyük)", fiyat: 30, en: "Ayran (large)" },
      { ad: "Ayran (Küçük)", fiyat: 20, en: "Ayran (small)" },
      { ad: "330 ml Kola, Fanta, Sprite", fiyat: 70, en: "330 ml Cola, Fanta, Sprite" },
      { ad: "330 ml Meyve Suyu", fiyat: 70, en: "330 ml fruit juice" },
      { ad: "Soda", fiyat: 20, en: "Mineral water" },
      { ad: "Meyveli Soda", fiyat: 25, en: "Fruit-flavoured mineral water" },
      { ad: "Su", fiyat: 15, en: "Water" },
      { ad: "Şalgam", fiyat: 60, en: "Şalgam (fermented turnip juice)" },
      { ad: "Şıra", fiyat: 60, en: "Şıra (grape must)" },
      { ad: "1 Lt Kola-Fanta", fiyat: 90, en: "1 l Cola or Fanta" },
      { ad: "2.5 Lt Kola-Fanta", fiyat: 120, en: "2.5 l Cola or Fanta" },
    ],
  },
];

export const URUNLER = MENU.flatMap((k) => k.urunler);

export function urunBul(ad: string): Urun {
  const u = URUNLER.find((x) => x.ad === ad);
  if (!u) throw new Error(`Menüde yok: ${ad}`);
  return u;
}
