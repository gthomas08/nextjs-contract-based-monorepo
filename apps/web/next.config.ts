import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  transpilePackages: ["@next-monorepo/contract"],
};

export default nextConfig;
