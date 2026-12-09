import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.postimg.cc",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/d/1OEYwPH1vBDwv1gldUTl4-1Q0uJc0Lm-G",
        search: "",
      },
    ],
  },
};

export default nextConfig;
