import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Galeri fotoğrafları şimdilik Google Haritalar işletme profilinden geliyor.
    // Kendi fotoğraflarınızı /public altına koyunca bu satıra gerek kalmaz.
    remotePatterns: [{ protocol: "https", hostname: "lh3.googleusercontent.com" }],
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
};

export default nextConfig;
