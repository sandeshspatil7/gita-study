import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build every page once, ahead of time, and save it as a plain file in out/.
  output: "export",
};

export default nextConfig;
