import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/apps/aura", destination: "/apps/via", permanent: true },
      { source: "/privacy/aura", destination: "/privacy/via", permanent: true },
      { source: "/terms/aura", destination: "/terms/via", permanent: true },
      { source: "/refund/aura", destination: "/refund/via", permanent: true },
      { source: "/delete/aura", destination: "/delete/via", permanent: true },
    ];
  },
};

export default nextConfig;
