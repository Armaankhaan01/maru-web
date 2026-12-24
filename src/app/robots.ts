import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/ops"],
      },
    ],
    sitemap: "https://marudairy.com/sitemap.xml",
    host: "https://marudairy.com",
  };
}
