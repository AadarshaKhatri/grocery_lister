import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental:{
    serverActions:{
      bodySizeLimit:"3mb"
    }
  },
    images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hcmxpwhuhbzdzeextsil.supabase.co",
        pathname: "/storage/v1/object/public/**", // allow all images in your public folder
      },
      {
        protocol: "https",
        hostname: "undraw.co",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
