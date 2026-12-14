import type { NextConfig } from "next";
import { mediaHostname } from "./src/lib/storage/media-host";

const mediaHost = mediaHostname();

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  images: {
    // Only our own upload host is optimised (see src/lib/storage/media-host.ts).
    remotePatterns: mediaHost ? [{ protocol: "https", hostname: mediaHost }] : [],
    formats: ["image/avif", "image/webp"],
  },
  // The RDS CA bundle is read at runtime by src/db/connect.ts.
  outputFileTracingIncludes: {
    "/**": ["./certs/**"],
  },
  // Basic security headers for every response (HSTS is already added by Vercel).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
