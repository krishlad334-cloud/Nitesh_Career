import type { MetadataRoute } from "next";
import { serverFetchApi } from "@/lib/api";
import type { BlogPost } from "@/types";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes = [
    "",
    "/about",
    "/career",
    "/education",
    "/expertise",
    "/experience",
    "/achievements",
    "/blog",
    "/journey",
    "/testimonials",
    "/projects",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const blogs = await serverFetchApi<BlogPost[]>("/blogs?limit=50", []);
  for (const blog of blogs) {
    entries.push({
      url: `${siteUrl}/blog/${blog.slug}`,
      lastModified: new Date(blog.updatedAt || blog.publishedAt || Date.now()),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return entries;
}
