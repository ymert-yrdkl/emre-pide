export type MenuItem = {
  name: string;
  price: number;
  price15?: number;
  image?: string;
};

export type MenuCategoryKey =
  | "pideler"
  | "lahmacun"
  | "tatlilar"
  | "kiremit"
  | "icecekler";

export const categoryInfo: Record<MenuCategoryKey, { emoji: string; label: string; itemIcon: string }> = {
  pideler: { emoji: "🥙", label: "Pideler", itemIcon: "🍕" },
  lahmacun: { emoji: "🌯", label: "Lahmacun", itemIcon: "🌶️" },
  tatlilar: { emoji: "🍮", label: "Tatlılar", itemIcon: "🍰" },
  kiremit: { emoji: "🍳", label: "Kiremit", itemIcon: "🔥" },
  icecekler: { emoji: "🥤", label: "İçecekler", itemIcon: "🧃" },
};

export const menuData: Record<MenuCategoryKey, MenuItem[]> = {
  pideler: [
    { name: "Kıymalı Pide", price: 200, price15: 300, image: "/images/menu/kiymali.webp" },
    { name: "Kıymalı Yumurtalı Pide", price: 220, price15: 320, image: "/images/menu/kiymali-yumurtali.webp" },
    { name: "Kıymalı Kaşarlı Pide", price: 220, price15: 330, image: "/images/menu/kiymali-kasarli.webp" },
    { name: "Kuşbaşılı Pide", price: 220, price15: 330 },
    { name: "Kuşbaşılı Yumurtalı Pide", price: 240, price15: 350, image: "/images/menu/kusbasi-yumurtali.webp" },
    { name: "Kuşbaşılı Kaşarlı Pide", price: 240, price15: 350, image: "/images/menu/kusbasi-kasarli.webp" },
    { name: "Kaşarlı Pide", price: 220, price15: 330, image: "/images/menu/kasarli.webp" },
    { name: "Kaşarlı Yumurtalı Pide", price: 240, price15: 350, image: "/images/menu/kasarli-yumurtali.webp" },
    { name: "Kaşarlı Sosisli Pide", price: 250, price15: 375 },
    { name: "Kaşarlı Sebzeli Pide", price: 220, price15: 330 },
    { name: "Kaşarlı Mantarlı Pide", price: 240, price15: 360 },
    { name: "Kaşarlı Sucuklu Pide", price: 250, price15: 375, image: "/images/menu/kasarli-sucuklu.webp" },
    { name: "Kaşarlı Sucuklu Yumurtalı Pide", price: 270, price15: 395, image: "/images/menu/sucuklu-kasarli-yumurtali.webp" },
    { name: "Kavurmalı Pide", price: 350, price15: 525, image: "/images/menu/kavurmali-pide.webp" },
    { name: "Kavurmalı Kaşarlı Pide", price: 370, price15: 555, image: "/images/menu/kavurmali-kasarli.webp" },
    { name: "Pastırmalı Pide", price: 370, price15: 555, image: "/images/menu/pastirmali.webp" },
    { name: "Pastırmalı Kaşarlı Pide", price: 390, price15: 585, image: "/images/menu/pastirma-kasar.webp" },
    { name: "Bafra Pidesi", price: 250, price15: 375, image: "/images/menu/bafra-pidesi.webp" },
    { name: "Ton Balıklı Pide", price: 250, price15: 375 },
    { name: "Tavuklu Pide", price: 180, price15: 270, image: "/images/menu/tavuklu-pide.webp" },
    { name: "Tavuklu Kaşarlı Pide", price: 200, price15: 300, image: "/images/menu/tavuklu-kasarli.webp" },
    { name: "Tavuk Dönerli Pide", price: 180, price15: 270, image: "/images/menu/kasarli-tavuk-donerli-pide.webp" },
    { name: "Tavuk Döner Kaşarlı Pide", price: 200, price15: 300, image: "/images/menu/tavuk-donerli-kasarli-pide.webp" },
    { name: "Et Dönerli Pide", price: 350, price15: 525, image: "/images/menu/et-donerli.webp" },
    { name: "Et Döner Kaşarlı Pide", price: 370, price15: 555, image: "/images/menu/et-donerli-kasarli.webp" },
    { name: "Emre Pide Special", price: 220, price15: 330 },
    { name: "Ispanaklı Pide", price: 160, price15: 240 },
    { name: "Ispanaklı Kaşarlı Pide", price: 180, price15: 270 },
    { name: "Beyaz Peynirli Pide", price: 220, price15: 330 },
    { name: "Patatesli Pide", price: 160, price15: 240 },
    { name: "Pizza", price: 300, price15: 450 },
    { name: "Trabzon Pidesi", price: 300, price15: 450, image: "/images/menu/trabzon-pide.webp" },
    { name: "Trabzon Yağlısı", price: 300, price15: 450 },
    { name: "Çıtır Kıymalı Pide", price: 220, price15: 330 },
    { name: "Çıtır Kıymalı Kaşarlı Pide", price: 240, price15: 360, image: "/images/menu/citir-kiyma-kasar.webp" },
    { name: "Tam Karışık Pide", price: 300, price15: 450, image: "/images/menu/tam-karisik-pide.webp" },
  ],
  lahmacun: [
    { name: "Lahmacun", price: 110 },
    { name: "Kaşarlı Lahmacun", price: 120 },
    { name: "Cevizli Lahmacun", price: 130 },
  ],
  tatlilar: [
    { name: "Profiterol", price: 70 },
    { name: "Supangle", price: 70 },
    { name: "Kazandibi", price: 70 },
    { name: "Çikolatalı Pide", price: 200 },
    { name: "Çikolatalı Cevizli Pide", price: 230 },
  ],
  kiremit: [
    { name: "Kiremitte Köfte", price: 350, image: "/images/menu/kiremit-kofte.webp" },
    { name: "Kiremitte Kuşbaşı", price: 350, image: "/images/menu/kiremit-kusbasi.webp" },
    { name: "Kiremitte Sucuk", price: 300, image: "/images/menu/kiremit-sucuk.webp" },
    { name: "Kiremitte Kanat", price: 350 },
    { name: "Kiremitte Tavuk", price: 300, image: "/images/menu/kiremit-tavuk.webp" },
  ],
  icecekler: [
    { name: "Ayran (Büyük)", price: 30 },
    { name: "Ayran (Küçük)", price: 20 },
    { name: "330 ml Kola, Fanta, Sprite", price: 70 },
    { name: "330 ml Meyve Suyu", price: 70 },
    { name: "Soda", price: 20 },
    { name: "Meyveli Soda", price: 25 },
    { name: "Su", price: 15 },
    { name: "Şalgam", price: 60 },
    { name: "Şıra", price: 60 },
    { name: "1 Lt Kola-Fanta", price: 90 },
    { name: "2.5 Lt Kola-Fanta", price: 120 },
  ],
};
