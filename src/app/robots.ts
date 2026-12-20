// src/app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/portal"],
      },
    ],
    sitemap: "https://tapecut.info/sitemap.xml",
    host: "https://tapecut.info",
  };
}
