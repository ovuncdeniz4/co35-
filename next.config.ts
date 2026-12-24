import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/post/:slug",
        destination: "/journal/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
