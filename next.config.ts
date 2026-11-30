import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      { source: "/.well-known/site-visits/client.mjs", destination: "/api/site-visits/client.mjs" },
      { source: "/.well-known/site-visits/page", destination: "/api/site-visits/page" },
    ];
  },
  outputFileTracingIncludes: {
    "/api/ideas/[id]/export": ["./node_modules/pdfkit/js/data/**/*"]
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "2mb"
    }
  }
};

export default nextConfig;
