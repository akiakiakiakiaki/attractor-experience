import type { NextConfig } from 'next';

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');

const nextConfig: NextConfig = {
  output: 'export',
  // With a static export, a custom distDir is the folder the site is written to.
  distDir: process.env.NEXT_EXPORT_DIR || undefined,
  basePath: basePath || undefined,
  trailingSlash: true,
  sassOptions: {
    additionalData: `$base-path: "${basePath}";\n`,
  },
  images: { unoptimized: true },
};

export default nextConfig;
