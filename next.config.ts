import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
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
