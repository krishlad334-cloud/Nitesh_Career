"use client";

import { Save } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { singletonService } from "@/services";
import type { HomePageContent } from "@/types";

export default function AdminHomePage() {
  const [form, setForm] = useState<HomePageContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    singletonService
      .getHome()
      .then((res) => setForm(res.data.data))
      .catch(() => toast.error("Failed to load homepage content"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      const res = await singletonService.updateHome(form);
      setForm(res.data.data);
      toast.success("Home page content updated");
    } catch {
      toast.error("Failed to update home page content");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Home Page Management"
      description="Edit hero headline, CTAs, introduction, quote, and homepage visibility options."
    >
      {loading || !form ? (
        <div className="p-8 text-sm text-[#64748B]">Loading homepage content...</div>
      ) : (
        <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-6">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
              Hero Section
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Hero Headline *
              </label>
              <input
                type="text"
                required
                value={form.heroHeadline}
                onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Hero Subheadline *
              </label>
              <textarea
                rows={3}
                required
                value={form.heroSubheadline}
                onChange={(e) => setForm({ ...form, heroSubheadline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Primary CTA Label
                </label>
                <input
                  type="text"
                  value={form.heroPrimaryCtaLabel}
                  onChange={(e) => setForm({ ...form, heroPrimaryCtaLabel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Resume CTA Label
                </label>
                <input
                  type="text"
                  value={form.heroResumeCtaLabel}
                  onChange={(e) => setForm({ ...form, heroResumeCtaLabel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Contact CTA Label
                </label>
                <input
                  type="text"
                  value={form.heroSecondaryCtaLabel}
                  onChange={(e) => setForm({ ...form, heroSecondaryCtaLabel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
              Introduction, Quote & Contact CTA
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Introduction Section Title
              </label>
              <input
                type="text"
                value={form.introSectionTitle}
                onChange={(e) => setForm({ ...form, introSectionTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Introduction Description
              </label>
              <textarea
                rows={3}
                value={form.introSectionDescription}
                onChange={(e) => setForm({ ...form, introSectionDescription: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  About Preview Title
                </label>
                <input
                  type="text"
                  value={form.aboutPreviewTitle}
                  onChange={(e) => setForm({ ...form, aboutPreviewTitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Quote Attribution
                </label>
                <input
                  type="text"
                  value={form.philosophyAttribution}
                  onChange={(e) => setForm({ ...form, philosophyAttribution: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                About Preview Summary
              </label>
              <textarea
                rows={2}
                value={form.aboutPreviewSummary}
                onChange={(e) => setForm({ ...form, aboutPreviewSummary: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Featured Philosophy Quote
              </label>
              <textarea
                rows={2}
                value={form.philosophyQuote}
                onChange={(e) => setForm({ ...form, philosophyQuote: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Contact CTA Title
                </label>
                <input
                  type="text"
                  value={form.contactCtaTitle}
                  onChange={(e) => setForm({ ...form, contactCtaTitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Contact CTA Button Label
                </label>
                <input
                  type="text"
                  value={form.contactCtaButtonLabel}
                  onChange={(e) => setForm({ ...form, contactCtaButtonLabel: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Contact CTA Description
              </label>
              <textarea
                rows={2}
                value={form.contactCtaDescription}
                onChange={(e) => setForm({ ...form, contactCtaDescription: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-sm font-medium text-[#1E293B]">
              <input
                type="checkbox"
                checked={form.showExperienceStats}
                onChange={(e) =>
                  setForm({ ...form, showExperienceStats: e.target.checked })
                }
                className="w-4 h-4 accent-[#0B192C]"
              />
              <span>Display Verified Experience Statistics on Homepage</span>
            </label>
          </div>

          <div className="sticky bottom-20 lg:bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-5 py-3.5 shadow-lg flex items-center justify-between gap-4">
            <p className="text-xs text-[#64748B] hidden sm:block">
              Updates the live Home Page hero, quote, and CTA immediately.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 transition shadow-xs cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#C9A45C]" />
              <span>{saving ? "Saving..." : "Save Home Page"}</span>
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
