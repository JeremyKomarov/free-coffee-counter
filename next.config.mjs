import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  sassOptions: {
    loadPaths: [path.join(process.cwd(), "src/shared/styles")],
  },
};

export default nextConfig;
