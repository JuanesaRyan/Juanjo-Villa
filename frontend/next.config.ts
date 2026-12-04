import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // database/ and backend/ are workspace packages shipped as TypeScript source.
  transpilePackages: ["@juanjo/database", "@juanjo/backend"],
  cacheComponents: true,
  partialPrefetching: true,
  // Photos uploaded in the admin (Sanity) are served from its CDN.
  images: { remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
};

export default nextConfig;
