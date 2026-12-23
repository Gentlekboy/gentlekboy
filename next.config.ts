import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These used to be standalone pages; they are now sections of the home page.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/now", destination: "/#building", permanent: true },
      { source: "/skills", destination: "/#experience", permanent: true },
    ];
  },
};

export default nextConfig;
