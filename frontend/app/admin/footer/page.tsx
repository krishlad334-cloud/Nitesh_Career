"use client";

import { Plus, Save, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { singletonService } from "@/services";
import type { WebsiteSettings } from "@/types";

export default function AdminFooterPage() {
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    singletonService
      .getSettings()
      .then((res) => setSettings(res.data.data))
      .catch(() => toast.error("Failed to load footer settings"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const res = await singletonService.updateSettings(settings);
      setSettings(res.data.data);
      toast.success("Footer settings updated");
    } catch {
      toast.error("Failed to update footer settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Footer Management"
      description="Manage footer bio, quick navigation links, copyright text, Privacy Policy, and Terms."
    >
      {loading || !settings ? (
        <div className="p-8 text-sm text-[#64748B]">Loading footer settings...</div>
      ) : (
        <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-6">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Footer Short Bio
              </label>
              <textarea
                rows={3}
                value={settings.footerBio}
                onChange={(e) =>
                  setSettings({ ...settings, footerBio: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Copyright Text (Year is added dynamically)
              </label>
              <input
                type="text"
                value={settings.copyrightText}
                onChange={(e) =>
                  setSettings({ ...settings, copyrightText: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
                Quick Navigation Links
              </h2>
              <button
                type="button"
                onClick={() =>
                  setSettings({
                    ...settings,
                    footerQuickLinks: [
                      ...(settings.footerQuickLinks || []),
                      { label: "", href: "/", isVisible: true },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Link</span>
              </button>
            </div>

            {(settings.footerQuickLinks || []).map((link, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] items-center"
              >
                <input
                  type="text"
                  placeholder="Label"
                  value={link.label}
                  onChange={(e) => {
                    const next = [...settings.footerQuickLinks];
                    next[idx] = { ...link, label: e.target.value };
                    setSettings({ ...settings, footerQuickLinks: next });
                  }}
                  className="sm:col-span-5 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <input
                  type="text"
                  placeholder="/route"
                  value={link.href}
                  onChange={(e) => {
                    const next = [...settings.footerQuickLinks];
                    next[idx] = { ...link, href: e.target.value };
                    setSettings({ ...settings, footerQuickLinks: next });
                  }}
                  className="sm:col-span-5 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <label className="sm:col-span-1 flex items-center justify-center gap-1 text-xs">
                  <input
                    type="checkbox"
                    checked={link.isVisible}
                    onChange={(e) => {
                      const next = [...settings.footerQuickLinks];
                      next[idx] = { ...link, isVisible: e.target.checked };
                      setSettings({ ...settings, footerQuickLinks: next });
                    }}
                  />
                  Show
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      footerQuickLinks: settings.footerQuickLinks.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                  className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
              Legal Pages Content
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Privacy Policy (/privacy)
              </label>
              <textarea
                rows={4}
                value={settings.privacyPolicyContent}
                onChange={(e) =>
                  setSettings({ ...settings, privacyPolicyContent: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Terms & Conditions (/terms)
              </label>
              <textarea
                rows={4}
                value={settings.termsContent}
                onChange={(e) =>
                  setSettings({ ...settings, termsContent: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>
          </div>

          <div className="sticky bottom-20 lg:bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-5 py-3.5 shadow-lg flex items-center justify-between gap-4">
            <p className="text-xs text-[#64748B] hidden sm:block">
              Updates footer navigation, bio, and legal pages.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 transition cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#C9A45C]" />
              <span>{saving ? "Saving..." : "Save Footer & Legal Settings"}</span>
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
