import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this project (a lockfile exists higher up too).
  outputFileTracingRoot: path.resolve(import.meta.dirname),
  devIndicators: false,
  // Old project URLs → new custom slugs (keeps previously shared links working).
  async redirects() {
    return [
      { source: "/work/project-one", destination: "/work/thumbnaildesigns", permanent: true },
      { source: "/work/project-two", destination: "/work/sportdesigns", permanent: true },
    ];
  },
};

export default nextConfig;
