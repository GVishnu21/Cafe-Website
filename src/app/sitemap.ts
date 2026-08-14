import type { MetadataRoute } from "next";

// Required for static export (`output: "export"`) — this route has no
// dynamic input, so it can be generated once at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://gvishnu21.github.io/Cafe-Website",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
