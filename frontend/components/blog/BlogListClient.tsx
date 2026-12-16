"use client";

import { BookOpen, Clock, Search, Tag, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { EmptyState, SectionHeading } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { BlogCategory, BlogPost } from "@/types";
import { formatDate } from "@/utils/format";

export function BlogListClient({
  blogs,
  categories,
  featuredBlog,
  popularBlogs,
  meta,
}: {
  blogs: BlogPost[];
  categories: BlogCategory[];
  featuredBlog: BlogPost | null;
  popularBlogs: BlogPost[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentSearch = searchParams.get("search") || "";
  const currentCategory = searchParams.get("category") || "all";
  const currentTag = searchParams.get("tag") || "";
  const [searchInput, setSearchInput] = useState(currentSearch);

  const pushParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, val] of Object.entries(updates)) {
      if (!val || val === "all") {
        params.delete(key);
      } else {
        params.set(key, val);
      }
    }
    if (updates.page === undefined) {
      params.delete("page");
    }
    router.push(`/blog${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    pushParams({ search: searchInput.trim() || null });
  };

  return (
    <div className="py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Publications & Insights"
          title="Blog & Professional Insights"
          description="Articles on financial accounting, GST & taxation, business operations, and lessons learned over a 13+ year career."
        />

        {/* Featured Article Banner */}
        {featuredBlog && !currentSearch && currentCategory === "all" && !currentTag && meta.page === 1 && (
          <Link
            href={`/blog/${featuredBlog.slug}`}
            className="group block rounded-3xl bg-[#0B192C] text-white overflow-hidden mb-12 shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-manrope uppercase tracking-[0.18em] text-[#C9A45C] mb-3">
                  <span>Featured Article</span>
                  <span>•</span>
                  <span>{featuredBlog.readingTimeMinutes} min read</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold leading-tight group-hover:text-[#C9A45C] transition">
                  {featuredBlog.title}
                </h2>
                {featuredBlog.subtitle && (
                  <p className="mt-3 text-slate-300 text-base leading-relaxed">
                    {featuredBlog.subtitle}
                  </p>
                )}
                <p className="mt-4 text-sm text-slate-400 line-clamp-3">
                  {featuredBlog.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-3 text-xs text-slate-300">
                  <span className="font-semibold text-white">
                    {featuredBlog.authorName}
                  </span>
                  <span>•</span>
                  <span>{formatDate(featuredBlog.publishedAt || featuredBlog.createdAt)}</span>
                </div>
              </div>
              <div className="lg:col-span-5 bg-[#102542] min-h-[240px]">
                {featuredBlog.featuredImage ? (
                  <img
                    src={resolveAssetUrl(featuredBlog.featuredImage)}
                    alt={featuredBlog.featuredImageAlt || featuredBlog.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-10 text-[#C9A45C]/60">
                    <BookOpen className="w-16 h-16" />
                  </div>
                )}
              </div>
            </div>
          </Link>
        )}

        {/* Search & Category Filter */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 mb-10 space-y-4">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search articles by title, topic, or tag..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:outline-none focus:border-[#B8924A]"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-medium hover:bg-[#102542] transition cursor-pointer"
            >
              Search
            </button>
            {(currentSearch || currentCategory !== "all" || currentTag) && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  router.push("/blog");
                }}
                className="px-4 py-2.5 rounded-lg border border-[#E2E8F0] text-sm text-[#475569] hover:bg-[#F8FAFC] cursor-pointer"
              >
                Reset
              </button>
            )}
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => pushParams({ category: null })}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                currentCategory === "all"
                  ? "bg-[#0B192C] text-white"
                  : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] hover:border-[#B8924A]"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                type="button"
                onClick={() => pushParams({ category: cat.slug })}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  currentCategory === cat.slug
                    ? "bg-[#0B192C] text-white"
                    : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] hover:border-[#B8924A]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {currentTag && (
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <Tag className="w-3.5 h-3.5 text-[#B8924A]" />
              <span>Filtering by tag:</span>
              <span className="px-2 py-0.5 rounded bg-[#F6EFE0] text-[#9F7A34] font-semibold">
                {currentTag}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Article Grid */}
          <div className="lg:col-span-8">
            {blogs.length === 0 ? (
              <EmptyState
                title="No Published Articles Found"
                description="Try adjusting your search or category filter, or publish new articles from Admin → Blog Management."
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {blogs.map((post) => {
                  const catName =
                    typeof post.category === "object" && post.category
                      ? post.category.name
                      : "Article";
                  return (
                    <article
                      key={post._id}
                      className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#C9A45C] transition"
                    >
                      <div>
                        <Link href={`/blog/${post.slug}`} className="block">
                          {post.featuredImage ? (
                            <img
                              src={resolveAssetUrl(post.featuredImage)}
                              alt={post.featuredImageAlt || post.title}
                              className="w-full h-48 object-cover"
                            />
                          ) : (
                            <div className="w-full h-40 bg-[#102542] flex items-center justify-center text-[#C9A45C]">
                              <BookOpen className="w-8 h-8 opacity-70" />
                            </div>
                          )}
                        </Link>
                        <div className="p-6">
                          <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] mb-2">
                            <span className="font-semibold text-[#9F7A34]">
                              {catName}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {post.readingTimeMinutes} min read
                            </span>
                          </div>
                          <Link href={`/blog/${post.slug}`}>
                            <h3 className="font-editorial text-xl font-bold text-[#0B192C] hover:text-[#9F7A34] transition leading-snug">
                              {post.title}
                            </h3>
                          </Link>
                          <p className="text-sm text-[#475569] mt-2 line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>
                      <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                        <span>{post.authorName}</span>
                        <span>{formatDate(post.publishedAt || post.createdAt)}</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {meta.totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={meta.page <= 1}
                  onClick={() => pushParams({ page: String(meta.page - 1) })}
                  className="px-4 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm font-medium disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                <span className="text-sm text-[#64748B] px-3">
                  Page {meta.page} of {meta.totalPages}
                </span>
                <button
                  type="button"
                  disabled={meta.page >= meta.totalPages}
                  onClick={() => pushParams({ page: String(meta.page + 1) })}
                  className="px-4 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm font-medium disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </div>

          {/* Sidebar: Popular by real readership + Categories + Tags */}
          <aside className="lg:col-span-4 space-y-6">
            {popularBlogs.some((b) => b.viewsCount > 0) && (
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-[#B8924A]" />
                  <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.18em] text-[#0B192C]">
                    Popular Articles
                  </h3>
                </div>
                <div className="space-y-4">
                  {popularBlogs
                    .filter((b) => b.viewsCount > 0)
                    .slice(0, 4)
                    .map((pop) => (
                      <Link
                        key={pop._id}
                        href={`/blog/${pop.slug}`}
                        className="block group"
                      >
                        <p className="font-editorial font-bold text-sm text-[#0B192C] group-hover:text-[#9F7A34] transition leading-snug">
                          {pop.title}
                        </p>
                        <p className="text-xs text-[#64748B] mt-1">
                          {pop.viewsCount} views • {pop.readingTimeMinutes} min read
                        </p>
                      </Link>
                    ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6">
              <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.18em] text-[#0B192C] mb-4">
                Topics & Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {Array.from(new Set(blogs.flatMap((b) => b.tags || []))).map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => pushParams({ tag })}
                    className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#334155] hover:border-[#B8924A] cursor-pointer"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
