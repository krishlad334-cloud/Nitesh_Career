"use client";

import { ArrowLeft, Eye, Save, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { MediaUploadButton } from "@/components/admin/MediaUploadButton";
import { TiptapEditor } from "@/components/admin/TiptapEditor";
import { resolveAssetUrl } from "@/lib/api";
import { blogService } from "@/services";
import type { BlogCategory, BlogPost } from "@/types";
import { slugifyText } from "@/utils/format";
import { TiptapContentRenderer } from "@/utils/tiptapRenderer";

const EMPTY_DOC: Record<string, unknown> = {
  type: "doc",
  content: [{ type: "paragraph", content: [] }],
};

export function BlogForm({ blogId }: { blogId?: string }) {
  const router = useRouter();
  const isEditing = Boolean(blogId);

  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [manualSlug, setManualSlug] = useState(false);

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [slug, setSlug] = useState("");
  const [featuredImage, setFeaturedImage] = useState("");
  const [featuredImageAlt, setFeaturedImageAlt] = useState("");
  const [contentJson, setContentJson] = useState<Record<string, unknown>>(EMPTY_DOC);
  const [excerpt, setExcerpt] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [authorName, setAuthorName] = useState("Nitesh Malviya");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [canonicalUrl, setCanonicalUrl] = useState("");
  const [status, setStatus] = useState<"draft" | "published" | "scheduled">("draft");
  const [scheduledAt, setScheduledAt] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const catRes = await blogService.listCategories();
        const cats = catRes.data.data || [];
        setCategories(cats);

        if (blogId) {
          const blogRes = await blogService.getBySlugOrId(blogId, { scope: "admin" });
          const b: BlogPost = blogRes.data.data.blog;
          setTitle(b.title);
          setSubtitle(b.subtitle || "");
          setSlug(b.slug);
          setManualSlug(true);
          setFeaturedImage(b.featuredImage || "");
          setFeaturedImageAlt(b.featuredImageAlt || "");
          setContentJson(b.contentJson || EMPTY_DOC);
          setExcerpt(b.excerpt || "");
          setCategoryId(
            typeof b.category === "object" && b.category ? b.category._id : String(b.category)
          );
          setTagsText((b.tags || []).join(", "));
          setAuthorName(b.authorName || "Nitesh Malviya");
          setSeoTitle(b.seoTitle || "");
          setSeoDescription(b.seoDescription || "");
          setCanonicalUrl(b.canonicalUrl || "");
          setStatus(b.status);
          setScheduledAt(
            b.scheduledAt ? new Date(b.scheduledAt).toISOString().slice(0, 16) : ""
          );
          setIsFeatured(b.isFeatured);
        } else if (cats[0]) {
          setCategoryId(cats[0]._id);
        }
      } catch {
        toast.error("Failed to load blog editor data");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [blogId]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!manualSlug) {
      setSlug(slugifyText(val));
    }
  };

  const handleQuickAddCategory = async () => {
    const name = window.prompt("New category name:");
    if (!name || !name.trim()) return;
    try {
      const res = await blogService.createCategory({ name: name.trim() });
      const created = res.data.data;
      setCategories((prev) => [...prev, created]);
      setCategoryId(created._id);
      toast.success(`Category "${created.name}" created`);
    } catch {
      toast.error("Could not create category");
    }
  };

  const handleSubmit = async (
    e: React.FormEvent,
    overrideStatus?: "draft" | "published" | "scheduled"
  ) => {
    e.preventDefault();
    const targetStatus = overrideStatus || status;

    if (!categoryId) {
      toast.error("Please select a category");
      return;
    }
    if (targetStatus === "scheduled" && !scheduledAt) {
      toast.error("Please select a scheduled publication date and time");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        subtitle: subtitle.trim(),
        slug: slug.trim() || slugifyText(title),
        featuredImage,
        featuredImageAlt: featuredImageAlt.trim(),
        contentJson,
        excerpt: excerpt.trim(),
        category: categoryId,
        tags: tagsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        authorName: authorName.trim() || "Nitesh Malviya",
        seoTitle: seoTitle.trim(),
        seoDescription: seoDescription.trim(),
        canonicalUrl: canonicalUrl.trim(),
        status: targetStatus,
        scheduledAt:
          targetStatus === "scheduled" ? new Date(scheduledAt).toISOString() : null,
        isFeatured,
      };

      if (isEditing && blogId) {
        await blogService.update(blogId, payload);
        toast.success("Article updated");
      } else {
        await blogService.create(payload);
        toast.success(
          targetStatus === "published"
            ? "Article published"
            : targetStatus === "scheduled"
              ? "Article scheduled"
              : "Draft saved"
        );
      }
      router.push("/admin/blogs");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Failed to save article";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-sm text-[#64748B]">Loading Blog Editor...</div>;
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/blogs"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] hover:text-[#0B192C]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog Management</span>
        </Link>

        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0B192C] hover:border-[#B8924A] cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>Preview Article</span>
        </button>
      </div>

      <form onSubmit={(e) => handleSubmit(e)} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Editor Column */}
        <div className="lg:col-span-8 space-y-5">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Article Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="Enter a compelling headline"
                className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Subtitle
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Optional supporting summary"
                className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                URL Slug *
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#64748B]">/blog/</span>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setManualSlug(true);
                    setSlug(slugifyText(e.target.value));
                  }}
                  className="flex-1 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1.5">
                Rich Text Content *
              </label>
              <TiptapEditor
                initialContent={contentJson}
                onChange={setContentJson}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Custom Excerpt (auto-generated if left blank)
              </label>
              <textarea
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
          </div>
        </div>

        {/* Settings & Publishing Column */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-4">
            <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
              Publishing & Status
            </h2>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Publication Status
              </label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "draft" | "published" | "scheduled")
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              >
                <option value="draft">Draft (Private)</option>
                <option value="published">Published (Live)</option>
                <option value="scheduled">Scheduled Publication</option>
              </select>
            </div>

            {status === "scheduled" && (
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Schedule Date & Time *
                </label>
                <input
                  type="datetime-local"
                  required
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
            )}

            <label className="flex items-center gap-2 text-sm font-medium text-[#1E293B]">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#0B192C]"
              />
              <span>Featured Article</span>
            </label>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Article"}</span>
              </button>
              {status !== "published" && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={(e) => handleSubmit(e, "published")}
                  className="w-full py-2.5 rounded-lg bg-[#B8924A] text-white text-sm font-semibold hover:bg-[#9F7A34] disabled:opacity-60 cursor-pointer"
                >
                  Publish Immediately
                </button>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-4">
            <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
              Taxonomy & Cover
            </h2>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold uppercase text-[#334155]">
                  Category *
                </label>
                <button
                  type="button"
                  onClick={handleQuickAddCategory}
                  className="text-xs font-semibold text-[#9F7A34] hover:underline cursor-pointer"
                >
                  + New Category
                </button>
              </div>
              <select
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              >
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="GST, Accounting, Leadership"
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Author Name
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1.5">
                Featured Image
              </label>
              <MediaUploadButton
                value={featuredImage}
                onChange={setFeaturedImage}
                folder="blog-covers"
                category="blog"
                accept="image/jpeg,image/png,image/webp,image/avif"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Featured Image Alt Text
              </label>
              <input
                type="text"
                value={featuredImageAlt}
                onChange={(e) => setFeaturedImageAlt(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-3">
            <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
              Article SEO
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                SEO Title
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                SEO Description
              </label>
              <textarea
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Canonical URL (optional)
              </label>
              <input
                type="text"
                value={canonicalUrl}
                onChange={(e) => setCanonicalUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
          </div>
        </div>
      </form>

      {/* Preview Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 mb-6">
              <span className="text-xs font-manrope uppercase tracking-[0.18em] text-[#B8924A] font-semibold">
                Article Preview ({status})
              </span>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#F8FAFC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <h1 className="font-editorial text-3xl font-bold text-[#0B192C] mb-2">
              {title || "Untitled Article"}
            </h1>
            {subtitle && <p className="text-lg text-[#475569] mb-6">{subtitle}</p>}
            {featuredImage && (
              <img
                src={resolveAssetUrl(featuredImage)}
                alt={featuredImageAlt || title}
                className="w-full max-h-80 object-cover rounded-xl mb-6"
              />
            )}
            <TiptapContentRenderer contentJson={contentJson} />
          </div>
        </div>
      )}
    </div>
  );
}
