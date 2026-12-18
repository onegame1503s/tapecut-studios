// src/app/robots.ts
import type { MetadataRoute } from "next";
import { AGENCY_CONTACT } from "@/lib/siteNavigation";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${AGENCY_CONTACT.siteUrl}/sitemap.xml`,
  };
}