import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailClient } from "@/components/blog/BlogDetailClient";
import { resolveAssetUrl, serverFetchApi } from "@/lib/api";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import type { BlogPost } from "@/types";

export const dynamic = "force-dynamic";

interface BlogDetailResponse {
  blog: BlogPost;
  related: BlogPost[];
  previous: Pick<BlogPost, "title" | "slug" | "publishedAt"> | null;
  next: Pick<BlogPost, "title" | "slug" | "publishedAt"> | null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const payload = await serverFetchApi<BlogDetailResponse | null>(
    `/blogs/${encodeURIComponent(slug)}`,
    null
  );
  if (!payload?.blog) {
    return { title: "Article Not Found" };
  }
  const { blog } = payload;
  const title = blog.seoTitle || blog.title;
  const description = blog.seoDescription || blog.excerpt || blog.subtitle || "";
  const canonical = blog.canonicalUrl || `${SITE_URL}/blog/${blog.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: "article",
      url: canonical,
      publishedTime: blog.publishedAt || undefined,
      authors: [blog.authorName],
      ...(blog.featuredImage
        ? { images: [{ url: resolveAssetUrl(blog.featuredImage) }] }
        : {}),
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const payload = await serverFetchApi<BlogDetailResponse | null>(
    `/blogs/${encodeURIComponent(slug)}`,
    null
  );

  if (!payload?.blog) {
    notFound();
  }

  const { blog, related, previous, next } = payload;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.seoDescription || blog.excerpt,
    author: { "@type": "Person", name: blog.authorName },
    datePublished: blog.publishedAt || blog.createdAt,
    dateModified: blog.updatedAt,
    mainEntityOfPage: `${SITE_URL}/blog/${blog.slug}`,
    ...(blog.featuredImage ? { image: resolveAssetUrl(blog.featuredImage) } : {}),
  };

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: blog.title, path: `/blog/${blog.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogDetailClient
        blog={blog}
        related={related}
        previous={previous}
        next={next}
      />
    </>
  );
}
