import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { serverFetchApi, serverFetchApiFull } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { BlogCategory, BlogPost } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/blog", {
    title: "Blog & Professional Insights",
    description:
      "Articles by Nitesh Malviya on accounting, GST, taxation, finance, career journey, and life lessons.",
  });
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    category?: string;
    tag?: string;
    search?: string;
  }>;
}) {
  const sp = await searchParams;
  const query = new URLSearchParams();
  query.set("page", sp.page || "1");
  query.set("limit", "6");
  if (sp.category) query.set("category", sp.category);
  if (sp.tag) query.set("tag", sp.tag);
  if (sp.search) query.set("search", sp.search);

  const [listRes, categories, featuredList, popularList] = await Promise.all([
    serverFetchApiFull<BlogPost[]>(`/blogs?${query.toString()}`),
    serverFetchApi<BlogCategory[]>("/blog-categories", []),
    serverFetchApi<BlogPost[]>("/blogs?featured=true&limit=1", []),
    serverFetchApi<BlogPost[]>("/blogs?sort=popular&limit=5", []),
  ]);

  const blogs = listRes.data || [];
  const meta = (listRes.meta as {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  }) || { page: 1, limit: 6, total: blogs.length, totalPages: 1 };

  return (
    <Suspense fallback={<div className="p-12 text-center">Loading articles...</div>}>
      <BlogListClient
        blogs={blogs}
        categories={categories}
        featuredBlog={featuredList[0] || null}
        popularBlogs={popularList}
        meta={meta}
      />
    </Suspense>
  );
}
