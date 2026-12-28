import type { NextConfig } from "next";
import { homePortraitSources } from "./lib/home-portrait";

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
    formats: ["image/avif"],
    localPatterns: [],
    remotePatterns: Object.values(homePortraitSources).map((src) => new URL(src)),
  },
};

export default nextConfig;
