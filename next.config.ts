import type { NextConfig } from "next";
import { tenantSiteBaseUrl } from "./src/lib/snapshot-schema";

type RemotePatterns = NonNullable<NonNullable<NextConfig["images"]>["remotePatterns"]>;

const isProd = process.env.NODE_ENV === "production";

/**
 * Only this tenant's published images, `${PUBLIC_STORAGE_URL}/sites/${SITE_TENANT_ID}/img/**`, may be optimised by
 * next/image: another tenant's folder on the same storage host is not allowed.
 */
function siteStoragePattern(): RemotePatterns {
  const raw = tenantSiteBaseUrl(process.env.PUBLIC_STORAGE_URL, process.env.SITE_TENANT_ID);
  if (!raw) return [];
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return [];
    return [
      {
        protocol: url.protocol === "https:" ? "https" : "http",
        hostname: url.hostname,
        port: url.port,
        pathname: `${url.pathname.replace(/\/+$/, "")}/img/**`,
        search: "",
      },
    ];
  } catch {
    return [];
  }
}

// Next.js needs inline scripts (hydration data) and inline styles, so script/style keep 'unsafe-inline'.
// va.vercel-scripts.com: Vercel Analytics / Speed Insights debug scripts outside Vercel production.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com${isProd ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob:",
  "font-src 'self' https://fonts.gstatic.com",
  "connect-src 'self' https://api.web3forms.com https://va.vercel-scripts.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const nextConfig: NextConfig = {
  ...(isProd && {
    compiler: {
      removeConsole: { exclude: ["error", "warn"] },
    },
  }),
  experimental: {
    // Pages a visitor already opened are reused for 30s (default 5 min), so a sale or new unit shows up quickly
    // when they click between Home and Refurbished.
    staleTimes: { static: 30 },
    turbopackSourceMaps: false,
    turbopackInputSourceMaps: false,
    serverSourceMaps: false,
  },
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 750, 1080, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Dev storage is http://localhost:5000/site; never allow private-network image fetches in production.
    dangerouslyAllowLocalIP: !isProd,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "samsunghealthcare.com",
      },
      ...siteStoragePattern(),
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
