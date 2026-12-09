/**
 * Next.js config
 * - Strict mode on (double-runs effects in development to catch bugs)
 * - Lint errors don't block Vercel builds
 */

/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true
  }
};

export default nextConfig;