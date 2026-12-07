import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this project (a lockfile exists higher up too).
  outputFileTracingRoot: path.resolve(import.meta.dirname),
  devIndicators: false,
};

export default nextConfig;
