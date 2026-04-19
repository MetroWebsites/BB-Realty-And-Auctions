import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "busybeever.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.genspark.ai",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
  allowedDevOrigins: [
    "3001-io14wipe4mevcoiqsx4k8-c81df28e.sandbox.novita.ai",
    "3000-io14wipe4mevcoiqsx4k8-c81df28e.sandbox.novita.ai",
  ],
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
