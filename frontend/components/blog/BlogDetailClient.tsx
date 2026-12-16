"use client";

import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import React from "react";
import { HoverCard } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { BlogPost } from "@/types";
import { formatDate } from "@/utils/format";
import { TiptapContentRenderer } from "@/utils/tiptapRenderer";

export function BlogDetailClient({
  blog,
  related,
  previous,
  next,
}: {
  blog: BlogPost;
  related: BlogPost[];
  previous: Pick<BlogPost, "title" | "slug" | "publishedAt"> | null;
  next: Pick<BlogPost, "title" | "slug" | "publishedAt"> | null;
}) {
  const categoryName =
    typeof blog.category === "object" && blog.category
      ? blog.category.name
      : "Insights";

  return (
    <article className="py-6 sm:py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-5 sm:mb-6 flex items-center justify-between gap-4">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs font-semibold text-[#0B192C] shadow-xs hover:border-[#B8924A] hover:text-[#9F7A34] hover:-translate-x-0.5 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#B8924A] group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        {/* Single Unified Editorial Card */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-xs overflow-hidden">
          <header className="p-5 sm:p-8 md:p-12 border-b border-[#E2E8F0] space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-manrope text-[#64748B]">
              <span className="font-semibold uppercase tracking-[0.14em] text-[#9F7A34]">
                {categoryName}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {blog.readingTimeMinutes} min read
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(blog.publishedAt || blog.createdAt)}
              </span>
            </div>

            <h1 className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] leading-snug tracking-tight">
              {blog.title}
            </h1>

            {blog.subtitle && (
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                {blog.subtitle}
              </p>
            )}

            <p className="pt-2 text-sm text-[#64748B]">
              By <span className="font-semibold text-[#0B192C]">{blog.authorName}</span>
            </p>
          </header>

          {blog.featuredImage && (
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <img
                src={resolveAssetUrl(blog.featuredImage)}
                alt={blog.featuredImageAlt || blog.title}
                className="w-full max-h-[440px] object-cover"
              />
            </div>
          )}

          <div className="p-5 sm:p-8 md:p-12">
            <TiptapContentRenderer contentJson={blog.contentJson} />
          </div>
        </div>

        {/* Previous / Next Article Navigation */}
        {(previous || next) && (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {previous ? (
              <HoverCard className="rounded-xl bg-white border border-[#E2E8F0] hover:border-[#B8924A] transition-colors">
                <Link href={`/blog/${previous.slug}`} className="block p-5">
                  <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous Article
                  </span>
                  <p className="font-editorial font-bold text-[#0B192C] mt-1">
                    {previous.title}
                  </p>
                </Link>
              </HoverCard>
            ) : (
              <div />
            )}
            {next && (
              <HoverCard className="rounded-xl bg-white border border-[#E2E8F0] hover:border-[#B8924A] transition-colors">
                <Link href={`/blog/${next.slug}`} className="block p-5 text-left sm:text-right">
                  <span className="inline-flex items-center justify-start sm:justify-end gap-1 text-xs text-[#64748B]">
                    Next Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <p className="font-editorial font-bold text-[#0B192C] mt-1">
                    {next.title}
                  </p>
                </Link>
              </HoverCard>
            )}
          </div>
        )}

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="font-editorial text-2xl font-bold text-[#0B192C] mb-5">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item, idx) => (
                <HoverCard
                  key={item._id}
                  delay={idx * 0.04}
                  className="rounded-xl bg-white border border-[#E2E8F0] hover:border-[#C9A45C] transition-colors"
                >
                  <Link href={`/blog/${item.slug}`} className="block p-5 h-full">
                    <p className="text-xs text-[#9F7A34] font-semibold mb-1.5">
                      {item.readingTimeMinutes} min read
                    </p>
                    <h3 className="font-editorial text-lg font-bold text-[#0B192C] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-2 line-clamp-2">
                      {item.excerpt}
                    </p>
                  </Link>
                </HoverCard>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
