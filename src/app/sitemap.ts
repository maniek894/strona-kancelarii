import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { routes, siteUrl } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    routes.home,
    routes.about,
    routes.services,
    routes.journal,
    routes.contact,
    routes.privacy,
    routes.cookies,
  ];

  return [
    ...pages.map((path) => ({
      url: new URL(path, siteUrl).toString(),
      changeFrequency: "monthly" as const,
      priority: path === routes.home ? 1 : 0.7,
    })),
    ...articles.map((article) => ({
      url: new URL(`${routes.journal}/${article.slug}`, siteUrl).toString(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
