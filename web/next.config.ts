import type { NextConfig } from "next";
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

const nextConfig: NextConfig = {
  /* config options here */

  output: "standalone",

  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${API_URL}/api/:path*` },
      { source: "/uploads/:path*", destination: `${API_URL}/uploads/:path*` },
    ];
  },
  images:{
    dangerouslyAllowLocalIP: true, 
    remotePatterns:[
      {
      protocol: "https",
      hostname: "docker.mrzcyber.dev",
      pathname: "/uploads/**",
      }
    ]
  },

  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
