"use client";

import { ExternalLink, FileCheck2, Save, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUploadButton } from "@/components/admin/MediaUploadButton";
import { ResumeDownloadButton } from "@/components/shared/ResumeDownloadButton";
import { resolveAssetUrl } from "@/lib/api";
import { resumeService } from "@/services";
import type { ResumeData } from "@/types";

export default function AdminResumePage() {
  const [form, setForm] = useState<ResumeData>({
    title: "Nitesh Malviya - Professional Resume",
    fileUrl: "",
    fileName: "Nitesh-Malviya-Resume.pdf",
    summary: "",
    updatedDateLabel: "",
    isVisible: true,
    useGeneratedFallback: true,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    resumeService
      .get({ scope: "admin" })
      .then((res) => {
        if (res.data.data) setForm(res.data.data);
      })
      .catch(() => toast.error("Failed to load resume configuration"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await resumeService.upsert(form);
      setForm(res.data.data);
      toast.success("Resume configuration saved");
    } catch {
      toast.error("Failed to update resume settings");
    } finally {
      setSaving(false);
    }
  };

  const handleClearFile = async () => {
    try {
      const res = await resumeService.remove();
      setForm(res.data.data);
      toast.success("Uploaded PDF cleared");
    } catch {
      toast.error("Failed to clear uploaded PDF");
    }
  };

  return (
    <AdminShell
      title="Resume Management"
      description="Upload an official PDF resume or enable dynamic PDF generation from verified records."
    >
      {loading ? (
        <div className="p-8 text-sm text-[#64748B]">Loading resume settings...</div>
      ) : (
        <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-6">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex items-center gap-3 pb-2 border-b border-[#E2E8F0]">
              <FileCheck2 className="w-5 h-5 text-[#B8924A]" />
              <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
                Resume File & Visibility
              </h2>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Resume Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Download Filename
                </label>
                <input
                  type="text"
                  value={form.fileName}
                  onChange={(e) => setForm({ ...form, fileName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Updated Label (e.g., Dec 2026)
                </label>
                <input
                  type="text"
                  value={form.updatedDateLabel}
                  onChange={(e) =>
                    setForm({ ...form, updatedDateLabel: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1.5">
                Upload Official Resume PDF
              </label>
              <MediaUploadButton
                value={form.fileUrl}
                onChange={(url) => setForm({ ...form, fileUrl: url })}
                folder="resume"
                category="resume"
                accept="application/pdf"
                label="Upload Resume PDF"
              />
              {form.fileUrl && (
                <div className="mt-2 flex items-center gap-3">
                  <a
                    href={resolveAssetUrl(form.fileUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] hover:underline"
                  >
                    <span>Preview Uploaded PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={handleClearFile}
                    className="inline-flex items-center gap-1 text-xs text-red-600 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove Uploaded PDF</span>
                  </button>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Notes / Summary
              </label>
              <textarea
                rows={3}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div className="space-y-2 pt-2">
              <label className="flex items-center gap-2 text-sm font-medium text-[#1E293B]">
                <input
                  type="checkbox"
                  checked={form.isVisible}
                  onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
                  className="w-4 h-4 accent-[#0B192C]"
                />
                <span>Show Resume Download Button on Public Website</span>
              </label>

              <label className="flex items-center gap-2 text-sm font-medium text-[#1E293B]">
                <input
                  type="checkbox"
                  checked={form.useGeneratedFallback}
                  onChange={(e) =>
                    setForm({ ...form, useGeneratedFallback: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#0B192C]"
                />
                <span>
                  Generate PDF dynamically from verified Profile, Experience, Education & Skills when no PDF is uploaded
                </span>
              </label>
            </div>
          </div>

          <div className="sticky bottom-20 lg:bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-5 py-3.5 shadow-lg flex flex-wrap items-center justify-between gap-4">
            <ResumeDownloadButton label="Test Resume Download" resume={form} />
            <button
              type="submit"
              disabled={saving}
              className="ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 transition cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#C9A45C]" />
              <span>{saving ? "Saving..." : "Save Resume Settings"}</span>
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
