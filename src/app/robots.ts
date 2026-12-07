import type { MetadataRoute } from "next";
import { siteUrl, siteUrlConfigured } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
    ...(siteUrlConfigured ? { host: siteUrl } : {}),
  };
}
