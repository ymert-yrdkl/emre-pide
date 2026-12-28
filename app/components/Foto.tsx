type Ozellik = { ad: string; alt: string; className?: string; sizes?: string; once?: boolean };

function Resim({ kaynak, alt, en, boy, sizes, once, className }: { kaynak: (tur: string) => string; alt: string; en: number; boy: number; sizes?: string; once?: boolean; className?: string }) {
  return (
    <picture>
      <source type="image/avif" srcSet={kaynak("avif")} sizes={sizes} />
      <img
        className={className}
        srcSet={kaynak("webp")}
        sizes={sizes}
        alt={alt}
        width={en}
        height={boy}
        loading={once ? "eager" : "lazy"}
        fetchPriority={once ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

/** Arka planı saydam pide: hepsi aynı kalıpta, yatay */
export function Pide({ ad, sizes = "100vw", ...r }: Ozellik) {
  return <Resim kaynak={(t) => `/pide/${ad}-900.${t} 900w, /pide/${ad}-1800.${t} 1800w`} en={1800} boy={900} sizes={sizes} {...r} />;
}

/** Arka planı saydam tek tabak: Trabzon pidesi ve kiremitler */
export function Tabak({ ad, en = 1400, boy = 1400, sizes = "60vw", ...r }: Ozellik & { en?: number; boy?: number }) {
  return <Resim kaynak={(t) => `/pide/${ad}-700.${t} 700w, /pide/${ad}-1400.${t} 1400w`} en={en} boy={boy} sizes={sizes} {...r} />;
}

/** Taş tezgâh üstünde kare ürün fotoğrafı */
export function Kare({ ad, ...r }: Ozellik) {
  return <Resim kaynak={(t) => `/tabak/${ad}-400.${t} 400w, /tabak/${ad}.${t} 640w`} en={640} boy={640} sizes="(min-width: 900px) 23vw, 152px" {...r} />;
}

export function Yakin({ ad, ...r }: Ozellik) {
  return <Resim kaynak={(t) => `/yakin/${ad}.${t}`} en={800} boy={1000} {...r} />;
}
