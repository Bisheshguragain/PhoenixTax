import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "d2xsxph8kpxj0f.cloudfront.net" },
      { protocol: "https", hostname: "cdn-assets-us.s3.us-east-1.amazonaws.com" },
      { protocol: "https", hostname: "files.manuscdn.com" },
    ],
  },
};

export default nextConfig;
