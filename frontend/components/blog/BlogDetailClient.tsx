"use client";

import { ArrowLeft, ArrowRight, Calendar, Clock, Share2, Tag } from "lucide-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";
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

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Article link copied to clipboard");
    } catch {
      toast.error("Unable to copy link");
    }
  };

  const shareToLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const shareToWhatsApp = () => {
    const text = encodeURIComponent(`${blog.title} — ${window.location.href}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <article className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#0B192C] mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>

        <header className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-manrope">
            <span className="px-3 py-1 rounded-full bg-[#F6EFE0] text-[#9F7A34] font-semibold">
              {categoryName}
            </span>
            <span className="inline-flex items-center gap-1 text-[#64748B]">
              <Clock className="w-3.5 h-3.5" />
              {blog.readingTimeMinutes} min read
            </span>
            <span className="inline-flex items-center gap-1 text-[#64748B]">
              <Calendar className="w-3.5 h-3.5" />
              Published {formatDate(blog.publishedAt || blog.createdAt)}
            </span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B192C] leading-tight">
            {blog.title}
          </h1>

          {blog.subtitle && (
            <p className="text-lg sm:text-xl text-[#475569] leading-relaxed">
              {blog.subtitle}
            </p>
          )}

          <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4 text-sm text-[#64748B]">
            <div>
              By <span className="font-semibold text-[#0B192C]">{blog.authorName}</span>
              {blog.updatedAt && (
                <span className="ml-3 text-xs">
                  (Updated {formatDate(blog.updatedAt)})
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={shareToLinkedIn}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium text-[#0B192C] hover:border-[#B8924A] cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </button>
              <button
                type="button"
                onClick={shareToWhatsApp}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium text-[#0B192C] hover:border-emerald-500 cursor-pointer"
              >
                <span>WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={copyShareLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium text-[#0B192C] hover:border-[#B8924A] cursor-pointer"
              >
                <span>Copy Link</span>
              </button>
            </div>
          </div>
        </header>

        {blog.featuredImage && (
          <div className="mb-10 rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white">
            <img
              src={resolveAssetUrl(blog.featuredImage)}
              alt={blog.featuredImageAlt || blog.title}
              className="w-full max-h-[480px] object-cover"
            />
          </div>
        )}

        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-10 md:p-12 shadow-xs">
          <TiptapContentRenderer contentJson={blog.contentJson} />

          {blog.tags && blog.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-[#B8924A]" />
              {blog.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="px-3 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#334155] hover:border-[#B8924A]"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Previous / Next Article Navigation */}
        {(previous || next) && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {previous ? (
              <Link
                href={`/blog/${previous.slug}`}
                className="rounded-xl bg-white border border-[#E2E8F0] p-5 hover:border-[#B8924A] transition"
              >
                <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous Article
                </span>
                <p className="font-editorial font-bold text-[#0B192C] mt-1">
                  {previous.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link
                href={`/blog/${next.slug}`}
                className="rounded-xl bg-white border border-[#E2E8F0] p-5 text-right hover:border-[#B8924A] transition"
              >
                <span className="inline-flex items-center justify-end gap-1 text-xs text-[#64748B]">
                  Next Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <p className="font-editorial font-bold text-[#0B192C] mt-1">
                  {next.title}
                </p>
              </Link>
            )}
          </div>
        )}

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-editorial text-2xl font-bold text-[#0B192C] mb-6">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item._id}
                  href={`/blog/${item.slug}`}
                  className="rounded-xl bg-white border border-[#E2E8F0] p-5 hover:border-[#C9A45C] transition"
                >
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
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
