"use client";

import { Plus, Save, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUploadButton } from "@/components/admin/MediaUploadButton";
import { singletonService } from "@/services";
import type { Profile } from "@/types";

export default function AdminProfilePage() {
  const [form, setForm] = useState<Profile>({
    fullName: "",
    designation: "",
    tagline: "",
    shortIntroduction: "",
    experienceYears: "",
    profilePhotoUrl: "",
    email: "",
    phone: "",
    officeAddress: "",
    location: "",
    linkedInUrl: "",
    socialLinks: [],
    verifiedStats: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    singletonService
      .getProfile()
      .then((res) => {
        if (res.data.data) setForm(res.data.data);
      })
      .catch(() => toast.error("Failed to load profile"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await singletonService.updateProfile(form);
      setForm(res.data.data);
      toast.success("Profile updated successfully");
    } catch {
      toast.error("Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Profile Management"
      description="Manage identity, portrait photograph, contact details, and verified statistics."
    >
      {loading ? (
        <div className="p-8 text-sm text-[#64748B]">Loading profile...</div>
      ) : (
        <form onSubmit={handleSave} className="max-w-4xl space-y-6">
          <div className="rounded-2xl bg-white border border-[#E7E4DC] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
              Core Identity
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Professional Designation *
                </label>
                <input
                  type="text"
                  required
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Experience Badge
                </label>
                <input
                  type="text"
                  value={form.experienceYears}
                  onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                  placeholder="e.g., 13+ Years"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Professional Tagline
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Short Professional Introduction
              </label>
              <textarea
                rows={3}
                value={form.shortIntroduction}
                onChange={(e) => setForm({ ...form, shortIntroduction: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1.5">
                Profile Photograph
              </label>
              <MediaUploadButton
                value={form.profilePhotoUrl}
                onChange={(url) => setForm({ ...form, profilePhotoUrl: url })}
                folder="profile"
                category="profile"
                accept="image/jpeg,image/png,image/webp,image/avif"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E7E4DC] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
              Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Professional Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
                Office Address (Optional)
              </label>
              <input
                type="text"
                value={form.officeAddress}
                onChange={(e) => setForm({ ...form, officeAddress: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E7E4DC] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
                  Verified Experience Statistics
                </h2>
                <p className="text-xs text-[#64748B]">
                  Only display verified numbers approved by the owner.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    verifiedStats: [
                      ...(form.verifiedStats || []),
                      { label: "", value: "", helperText: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E4DC] text-xs font-semibold text-[#0B192C] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Stat</span>
              </button>
            </div>

            {(form.verifiedStats || []).map((stat, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E4DC]"
              >
                <input
                  type="text"
                  placeholder="Label (e.g., Years of Experience)"
                  value={stat.label}
                  onChange={(e) => {
                    const next = [...form.verifiedStats];
                    next[idx] = { ...stat, label: e.target.value };
                    setForm({ ...form, verifiedStats: next });
                  }}
                  className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E7E4DC] bg-white text-sm"
                />
                <input
                  type="text"
                  placeholder="Value (e.g., 13+ Years)"
                  value={stat.value}
                  onChange={(e) => {
                    const next = [...form.verifiedStats];
                    next[idx] = { ...stat, value: e.target.value };
                    setForm({ ...form, verifiedStats: next });
                  }}
                  className="sm:col-span-3 px-3 py-2 rounded-lg border border-[#E7E4DC] bg-white text-sm"
                />
                <input
                  type="text"
                  placeholder="Helper note"
                  value={stat.helperText || ""}
                  onChange={(e) => {
                    const next = [...form.verifiedStats];
                    next[idx] = { ...stat, helperText: e.target.value };
                    setForm({ ...form, verifiedStats: next });
                  }}
                  className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E7E4DC] bg-white text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = form.verifiedStats.filter((_, i) => i !== idx);
                    setForm({ ...form, verifiedStats: next });
                  }}
                  className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save Profile Changes"}</span>
          </button>
        </form>
      )}
    </AdminShell>
  );
}
