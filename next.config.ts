import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com",
  "font-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const mediaCacheHeaders = [
  {
    key: "Cache-Control",
    value: "public, max-age=2592000, stale-while-revalidate=86400",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/hero/:path*", headers: mediaCacheHeaders },
      { source: "/life/:path*", headers: mediaCacheHeaders },
      { source: "/books/:path*", headers: mediaCacheHeaders },
      { source: "/brands/:path*", headers: mediaCacheHeaders },
      { source: "/built-interactive/:path*", headers: mediaCacheHeaders },
      { source: "/case-studies/:path*", headers: mediaCacheHeaders },
      { source: "/research/:path*", headers: mediaCacheHeaders },
      { source: "/creative-desk/:path*", headers: mediaCacheHeaders },
      { source: "/posters/:path*", headers: mediaCacheHeaders },
      { source: "/playground/:path*", headers: mediaCacheHeaders },
    ];
  },
};

export default nextConfig;
