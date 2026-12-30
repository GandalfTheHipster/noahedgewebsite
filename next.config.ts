import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  async redirects() {
    return ["2021", "2023", "2026"].map((year) => ({
      source: `/bape/olympics/${year}/medaltable`,
      destination: `/bape/olympics/${year}/results`,
      permanent: true,
    }));
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
