"use client";

import { Plus, Save, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUploadButton } from "@/components/admin/MediaUploadButton";
import { singletonService } from "@/services";
import type { AboutContent } from "@/types";

const TEXT_FIELDS: { key: keyof AboutContent; label: string }[] = [
  { key: "professionalIntroduction", label: "Professional Introduction" },
  { key: "personalBackground", label: "Personal Background" },
  { key: "careerStartingPoint", label: "Career Starting Point" },
  { key: "interestInAccounting", label: "Interest in Accounting & Finance" },
  { key: "professionalDevelopment", label: "Professional Development" },
  { key: "workPhilosophy", label: "Work Philosophy" },
  { key: "personalValues", label: "Personal Values" },
  { key: "professionalEthics", label: "Professional Ethics" },
  { key: "leadershipApproach", label: "Leadership Approach" },
  { key: "continuousLearning", label: "Continuous Learning" },
  { key: "futureGoals", label: "Future Goals" },
];

export default function AdminAboutPage() {
  const [form, setForm] = useState<AboutContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    singletonService
      .getAbout()
      .then((res) => setForm(res.data.data))
      .catch(() => toast.error("Failed to load About Me content"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      const res = await singletonService.updateAbout(form);
      setForm(res.data.data);
      toast.success("About Me content updated");
    } catch {
      toast.error("Failed to save About Me content");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="About Me Management"
      description="Manage personal narrative, ethics, highlighted quotes, blocks, and milestones."
    >
      {loading || !form ? (
        <div className="p-8 text-sm text-[#64748B]">Loading About Me content...</div>
      ) : (
        <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-6">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Editorial Headline *
              </label>
              <input
                type="text"
                required
                value={form.headline}
                onChange={(e) => setForm({ ...form, headline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1.5">
                About Page Portrait Image
              </label>
              <MediaUploadButton
                value={form.profileImageUrl}
                onChange={(url) => setForm({ ...form, profileImageUrl: url })}
                folder="about"
                accept="image/jpeg,image/png,image/webp"
              />
            </div>

            {TEXT_FIELDS.map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  {field.label}
                </label>
                <textarea
                  rows={3}
                  value={String(form[field.key] || "")}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
            ))}

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Highlighted Quotes (one per line)
              </label>
              <textarea
                rows={3}
                value={(form.highlightedQuotes || []).join("\n")}
                onChange={(e) =>
                  setForm({
                    ...form,
                    highlightedQuotes: e.target.value
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
          </div>

          {/* Dynamic Content Blocks */}
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
                Editorial Content Blocks
              </h2>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    contentBlocks: [
                      ...(form.contentBlocks || []),
                      { heading: "", body: "", imageUrl: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Block</span>
              </button>
            </div>

            {(form.contentBlocks || []).map((block, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    placeholder="Block Heading"
                    value={block.heading}
                    onChange={(e) => {
                      const next = [...form.contentBlocks];
                      next[idx] = { ...block, heading: e.target.value };
                      setForm({ ...form, contentBlocks: next });
                    }}
                    className="flex-1 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        contentBlocks: form.contentBlocks.filter((_, i) => i !== idx),
                      })
                    }
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  placeholder="Block body..."
                  value={block.body}
                  onChange={(e) => {
                    const next = [...form.contentBlocks];
                    next[idx] = { ...block, body: e.target.value };
                    setForm({ ...form, contentBlocks: next });
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <MediaUploadButton
                  value={block.imageUrl || ""}
                  onChange={(url) => {
                    const next = [...form.contentBlocks];
                    next[idx] = { ...block, imageUrl: url };
                    setForm({ ...form, contentBlocks: next });
                  }}
                  folder="about"
                  label="Upload Block Image (optional)"
                />
              </div>
            ))}
          </div>

          {/* Important Milestones */}
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
                Important Milestones
              </h2>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    importantMilestones: [
                      ...(form.importantMilestones || []),
                      { year: "", title: "", summary: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Milestone</span>
              </button>
            </div>

            {(form.importantMilestones || []).map((m, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
              >
                <input
                  type="text"
                  placeholder="Year"
                  value={m.year}
                  onChange={(e) => {
                    const next = [...form.importantMilestones];
                    next[idx] = { ...m, year: e.target.value };
                    setForm({ ...form, importantMilestones: next });
                  }}
                  className="sm:col-span-2 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <input
                  type="text"
                  placeholder="Milestone Title"
                  value={m.title}
                  onChange={(e) => {
                    const next = [...form.importantMilestones];
                    next[idx] = { ...m, title: e.target.value };
                    setForm({ ...form, importantMilestones: next });
                  }}
                  className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <input
                  type="text"
                  placeholder="Summary"
                  value={m.summary}
                  onChange={(e) => {
                    const next = [...form.importantMilestones];
                    next[idx] = { ...m, summary: e.target.value };
                    setForm({ ...form, importantMilestones: next });
                  }}
                  className="sm:col-span-5 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      importantMilestones: form.importantMilestones.filter((_, i) => i !== idx),
                    })
                  }
                  className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="sticky bottom-20 lg:bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-5 py-3.5 shadow-lg flex items-center justify-between gap-4">
            <p className="text-xs text-[#64748B] hidden sm:block">
              Updates your About Me page narrative and milestones immediately.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 transition shadow-xs cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#C9A45C]" />
              <span>{saving ? "Saving..." : "Save About Me"}</span>
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
