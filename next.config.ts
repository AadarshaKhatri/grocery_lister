import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental:{
    serverActions:{
      bodySizeLimit:"3mb"
    }
  },
   images: {
      domains:["hcmxpwhuhbzdzeextsil.supabase.co","undraw.co"]
  },
  webpack: (config) => {
    config.externals.push({
      'node:crypto': 'commonjs crypto',
    });
    return config;
  },
  
};

export default nextConfig;
