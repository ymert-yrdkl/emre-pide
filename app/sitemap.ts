import type { MetadataRoute } from "next";
import { ISLETME } from "./data/isletme";

export default function siteHaritasi(): MetadataRoute.Sitemap {
  return ["", "/lezzetler", "/hikaye", "/iletisim"].map((y) => ({ url: ISLETME.site + (y || "/"), lastModified: "2026-12-28" }));
}
