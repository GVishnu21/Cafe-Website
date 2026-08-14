import type { MetadataRoute } from "next";

// Required for static export (`output: "export"`) — this route has no
// dynamic input, so it can be generated once at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://gvishnu21.github.io/Cafe-Website/sitemap.xml",
  };
}
