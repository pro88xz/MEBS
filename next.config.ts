import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Shared live links show a preview in other apps, which read only the first HTML. With this, title and picture are always in
  // its head, also in a copy the CDN made for a browser. Every other page is prerendered and loses nothing.
  htmlLimitedBots: /.*/,
  async headers() {
    return [
      {
        source: "/nalipo/live/:handle",
        headers: [
          // One minute and then gone. Nothing older is ever handed out, so a link never says "live" long after the end.
          { key: "Vercel-CDN-Cache-Control", value: "max-age=60" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Nalipo was called Orbit. Released apps and Google Play still use these addresses, so they have to keep working.
      { source: "/orbit", destination: "/nalipo", permanent: true },
      { source: "/orbit/:page(privacy|terms|guidelines)", destination: "/nalipo/:page", permanent: true },
      { source: "/apps/aura", destination: "/apps/via", permanent: true },
      { source: "/privacy/aura", destination: "/privacy/via", permanent: true },
      { source: "/terms/aura", destination: "/terms/via", permanent: true },
      { source: "/refund/aura", destination: "/refund/via", permanent: true },
      { source: "/delete/aura", destination: "/delete/via", permanent: true },
    ];
  },
};

export default nextConfig;
