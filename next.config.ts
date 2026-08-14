import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/Cafe-Website" : "",
  assetPrefix: isProd ? "/Cafe-Website/" : "",
  // Hides the dev-only "N" badge / route-info popup shown while running `next dev`.
  // Never appears in production regardless, but this keeps local dev clean too.
  devIndicators: false,
  images: {
    // Static export has no server to run the image optimizer, so images are
    // served as-is. The dangerouslyAllowSVG/CSP/localPatterns options that
    // only applied to that optimizer route are no longer needed.
    unoptimized: true,
  },
};

export default nextConfig;
