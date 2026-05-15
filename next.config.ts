import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  ...(isProd && {
    compiler: {
      removeConsole: { exclude: ["error", "warn"] },
    },
  }),
  experimental: {
    turbopackSourceMaps: false,
    turbopackInputSourceMaps: false,
    serverSourceMaps: false,
  },
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 750, 1080, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "samsunghealthcare.com",
      },
    ],
  },
};

export default nextConfig;
