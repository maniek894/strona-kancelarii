import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statyczny eksport: OVH serwuje pliki z katalogu `out`, bez Node.js.
  // Nagłówki bezpieczeństwa są w public/.htaccess, bo `headers()` nie działa przy eksporcie.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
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
