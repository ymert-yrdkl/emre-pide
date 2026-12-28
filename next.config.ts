import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    // Adı değişmeden içeriği değişmeyen fotoğraflar
    return ["/pide/:yol*", "/tabak/:yol*", "/yakin/:yol*", "/zemin/:yol*", "/logo/:yol*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
    }));
  },
  async redirects() {
    return [
      { source: "/blog/:yol*", destination: "/hikaye", permanent: true },
      { source: "/qr", destination: "https://menu.fanussoft.com/m/emre-pide", permanent: false },
    ];
  },
};

export default nextConfig;
