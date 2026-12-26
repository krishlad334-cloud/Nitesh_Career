"use client";

import { Plus, Save, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { singletonService } from "@/services";
import type { Profile } from "@/types";

export default function AdminSocialLinksPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    singletonService
      .getProfile()
      .then((res) => setProfile(res.data.data))
      .catch(() => toast.error("Failed to load social links"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    try {
      const res = await singletonService.updateProfile(profile);
      setProfile(res.data.data);
      toast.success("Social links updated");
    } catch {
      toast.error("Failed to save social links");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Social Links Management"
      description="Configure LinkedIn and public social profiles displayed across Hero, Contact, and Footer."
    >
      {loading || !profile ? (
        <div className="p-8 text-sm text-[#64748B]">Loading social links...</div>
      ) : (
        <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-6">
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Primary LinkedIn Profile URL
              </label>
              <input
                type="url"
                value={profile.linkedInUrl}
                onChange={(e) => setProfile({ ...profile, linkedInUrl: e.target.value })}
                placeholder="https://www.linkedin.com/in/..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
                Additional Social & Contact Links
              </h2>
              <button
                type="button"
                onClick={() =>
                  setProfile({
                    ...profile,
                    socialLinks: [
                      ...(profile.socialLinks || []),
                      { platform: "", label: "", url: "", isVisible: true },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#0B192C] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Link</span>
              </button>
            </div>

            {(profile.socialLinks || []).map((link, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] items-center"
              >
                <input
                  type="text"
                  placeholder="Platform (e.g., X)"
                  value={link.platform}
                  onChange={(e) => {
                    const next = [...profile.socialLinks];
                    next[idx] = { ...link, platform: e.target.value };
                    setProfile({ ...profile, socialLinks: next });
                  }}
                  className="sm:col-span-3 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <input
                  type="text"
                  placeholder="Display Label"
                  value={link.label}
                  onChange={(e) => {
                    const next = [...profile.socialLinks];
                    next[idx] = { ...link, label: e.target.value };
                    setProfile({ ...profile, socialLinks: next });
                  }}
                  className="sm:col-span-3 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <input
                  type="text"
                  placeholder="URL"
                  value={link.url}
                  onChange={(e) => {
                    const next = [...profile.socialLinks];
                    next[idx] = { ...link, url: e.target.value };
                    setProfile({ ...profile, socialLinks: next });
                  }}
                  className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm"
                />
                <label className="sm:col-span-1 flex items-center justify-center gap-1 text-xs">
                  <input
                    type="checkbox"
                    checked={link.isVisible}
                    onChange={(e) => {
                      const next = [...profile.socialLinks];
                      next[idx] = { ...link, isVisible: e.target.checked };
                      setProfile({ ...profile, socialLinks: next });
                    }}
                  />
                  Show
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const next = profile.socialLinks.filter((_, i) => i !== idx);
                    setProfile({ ...profile, socialLinks: next });
                  }}
                  className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="sticky bottom-20 lg:bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-5 py-3.5 shadow-lg flex items-center justify-between gap-4">
            <p className="text-xs text-[#64748B] hidden sm:block">
              Updates LinkedIn and social links across Hero, Contact, and Footer.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 transition cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#C9A45C]" />
              <span>{saving ? "Saving..." : "Save Social Links"}</span>
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
