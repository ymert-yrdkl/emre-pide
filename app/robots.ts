import type { MetadataRoute } from "next";
import { ISLETME } from "./data/isletme";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${ISLETME.site}/sitemap.xml` };
}
