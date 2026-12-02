import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain site to ./out (deploy that folder to Netlify).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
