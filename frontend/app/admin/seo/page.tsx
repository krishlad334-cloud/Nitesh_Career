"use client";

import { Plus, Save, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUploadButton } from "@/components/admin/MediaUploadButton";
import { singletonService } from "@/services";
import type { SEOSettings } from "@/types";

export default function AdminSeoPage() {
  const [form, setForm] = useState<SEOSettings | null>(null);
  const [keywordsText, setKeywordsText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    singletonService
      .getSeo()
      .then((res) => {
        const d = res.data.data;
        setForm(d);
        setKeywordsText((d?.globalKeywords || []).join(", "));
      })
      .catch(() => toast.error("Failed to load SEO settings"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        globalKeywords: keywordsText
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
      };
      const res = await singletonService.updateSeo(payload);
      setForm(res.data.data);
      toast.success("SEO settings updated");
    } catch {
      toast.error("Failed to update SEO settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="SEO Management"
      description="Control global metadata, Open Graph defaults, and page-specific SEO overrides."
    >
      {loading || !form ? (
        <div className="p-8 text-sm text-[#64748B]">Loading SEO settings...</div>
      ) : (
        <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-6">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
              Global Metadata
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Global Default Title *
              </label>
              <input
                type="text"
                required
                value={form.globalTitle}
                onChange={(e) => setForm({ ...form, globalTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Global Meta Description *
              </label>
              <textarea
                rows={3}
                required
                value={form.globalDescription}
                onChange={(e) =>
                  setForm({ ...form, globalDescription: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Global Keywords (comma-separated)
                </label>
                <input
                  type="text"
                  value={keywordsText}
                  onChange={(e) => setKeywordsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Twitter Handle
                </label>
                <input
                  type="text"
                  value={form.twitterHandle}
                  onChange={(e) => setForm({ ...form, twitterHandle: e.target.value })}
                  placeholder="@handle"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1.5">
                Default Open Graph Share Image
              </label>
              <MediaUploadButton
                value={form.ogImageUrl}
                onChange={(url) => setForm({ ...form, ogImageUrl: url })}
                folder="seo"
                accept="image/jpeg,image/png,image/webp"
              />
            </div>
          </div>

          {/* Per-Page SEO Overrides */}
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
                  Per-Page SEO Overrides
                </h2>
                <p className="text-xs text-[#64748B]">
                  Override title, description, or canonical URL for routes like /, /about, /career, /blog.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    pageOverrides: [
                      ...(form.pageOverrides || []),
                      { route: "/about", title: "", description: "", noIndex: false },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Page Override</span>
              </button>
            </div>

            {(form.pageOverrides || []).map((ov, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <input
                    type="text"
                    placeholder="Route (e.g., /career)"
                    value={ov.route}
                    onChange={(e) => {
                      const next = [...form.pageOverrides];
                      next[idx] = { ...ov, route: e.target.value };
                      setForm({ ...form, pageOverrides: next });
                    }}
                    className="sm:col-span-3 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="SEO Title"
                    value={ov.title}
                    onChange={(e) => {
                      const next = [...form.pageOverrides];
                      next[idx] = { ...ov, title: e.target.value };
                      setForm({ ...form, pageOverrides: next });
                    }}
                    className="sm:col-span-8 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        pageOverrides: form.pageOverrides.filter((_, i) => i !== idx),
                      })
                    }
                    className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Meta Description"
                  value={ov.description}
                  onChange={(e) => {
                    const next = [...form.pageOverrides];
                    next[idx] = { ...ov, description: e.target.value };
                    setForm({ ...form, pageOverrides: next });
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <label className="flex items-center gap-2 text-xs text-[#334155]">
                  <input
                    type="checkbox"
                    checked={Boolean(ov.noIndex)}
                    onChange={(e) => {
                      const next = [...form.pageOverrides];
                      next[idx] = { ...ov, noIndex: e.target.checked };
                      setForm({ ...form, pageOverrides: next });
                    }}
                  />
                  <span>Set noindex on this route</span>
                </label>
              </div>
            ))}
          </div>

          <div className="sticky bottom-20 lg:bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-5 py-3.5 shadow-lg flex items-center justify-between gap-4">
            <p className="text-xs text-[#64748B] hidden sm:block">
              Updates search engine metadata and page overrides.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 transition cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#C9A45C]" />
              <span>{saving ? "Saving..." : "Save SEO Settings"}</span>
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
