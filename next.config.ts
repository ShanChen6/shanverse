import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Lets server code read the [locale] segment without headers(), so pages stay static.
    rootParams: true,
  },
  // The share-card route reads its fonts and logo from disk; make sure they ship with it.
  outputFileTracingIncludes: { "/api/og": ["./src/assets/**"] },
  images: {
    // Next 16 only serves local images with a query string when allowed here.
    // /api/notion-media/... uses ?v= to bust caches when a Notion image changes.
    localPatterns: [
      { pathname: "/api/notion-media/**" },
      { pathname: "/**", search: "" },
    ],
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      {
        protocol: "https",
        hostname: "prod-files-secure.s3.us-west-2.amazonaws.com",
      },
      { protocol: "https", hostname: "s3.us-west-2.amazonaws.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
