"use client";

import { Save } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUploadButton } from "@/components/admin/MediaUploadButton";
import { singletonService } from "@/services";
import type { WebsiteSettings } from "@/types";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    singletonService
      .getSettings()
      .then((res) => setSettings(res.data.data))
      .catch(() => toast.error("Failed to load website settings"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const res = await singletonService.updateSettings(settings);
      setSettings(res.data.data);
      toast.success("Website settings saved");
    } catch {
      toast.error("Failed to save website settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Website Settings"
      description="Configure global branding, navigation behavior, and newsletter toggles."
    >
      {loading || !settings ? (
        <div className="p-8 text-sm text-[#64748B]">Loading website settings...</div>
      ) : (
        <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-6">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Website Name *
                </label>
                <input
                  type="text"
                  required
                  value={settings.siteName}
                  onChange={(e) =>
                    setSettings({ ...settings, siteName: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Site Tagline
                </label>
                <input
                  type="text"
                  value={settings.siteTagline}
                  onChange={(e) =>
                    setSettings({ ...settings, siteTagline: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1.5">
                Custom Brand Logo (Optional)
              </label>
              <MediaUploadButton
                value={settings.logoUrl}
                onChange={(url) => setSettings({ ...settings, logoUrl: url })}
                folder="branding"
                accept="image/jpeg,image/png,image/webp,image/avif"
              />
            </div>

            <div className="space-y-3 pt-2">
              <label className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B]">
                <input
                  type="checkbox"
                  checked={settings.stickyNavbar}
                  onChange={(e) =>
                    setSettings({ ...settings, stickyNavbar: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#0B192C]"
                />
                <span>Enable Sticky Top Navigation Bar</span>
              </label>

              <label className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B]">
                <input
                  type="checkbox"
                  checked={settings.showProjectsNav}
                  onChange={(e) =>
                    setSettings({ ...settings, showProjectsNav: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#0B192C]"
                />
                <span>Show Projects & Case Studies in Navigation</span>
              </label>

              <label className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B]">
                <input
                  type="checkbox"
                  checked={settings.newsletterEnabled}
                  onChange={(e) =>
                    setSettings({ ...settings, newsletterEnabled: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#0B192C]"
                />
                <span>Enable Newsletter Subscription Form in Footer</span>
              </label>

              <label className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B]">
                <input
                  type="checkbox"
                  checked={settings.emailServiceConfigured}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      emailServiceConfigured: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-[#0B192C]"
                />
                <span>Email Delivery Service Configured (for Newsletter Broadcasts)</span>
              </label>
            </div>
          </div>

          <div className="sticky bottom-20 lg:bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-5 py-3.5 shadow-lg flex items-center justify-between gap-4">
            <p className="text-xs text-[#64748B] hidden sm:block">
              Updates site branding, navigation, and newsletter toggles.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 transition cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#C9A45C]" />
              <span>{saving ? "Saving..." : "Save Website Settings"}</span>
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
