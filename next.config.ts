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
    unoptimized: true,
    // Locally-authored placeholder art only (see scripts/generate-placeholders.mjs).
    // Safe to allow SVG through the optimizer since we control every source file.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Allows the ?v= cache-busting query string (see lib/utils withVersion) on
    // local /public/images assets, so replacing a file's content forces
    // browsers to fetch the new bytes instead of serving a stale cached copy.
    localPatterns: [{ pathname: "/images/**" }],
  },
};

export default nextConfig;
