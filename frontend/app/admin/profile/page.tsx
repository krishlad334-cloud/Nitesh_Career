"use client";

import {
  Award,
  CheckCircle2,
  FileText,
  Mail,
  MapPin,
  Phone,
  Plus,
  Save,
  Trash2,
  User,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaUploadButton } from "@/components/admin/MediaUploadButton";
import { resolveAssetUrl } from "@/lib/api";
import { singletonService } from "@/services";
import type { Profile } from "@/types";

const INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#B8924A] focus:ring-2 focus:ring-[#B8924A]/15 transition";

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
    introTags: [],
  });
  const [newTag, setNewTag] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const addIntroTag = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const current = form.introTags || [];
    if (current.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      setNewTag("");
      return;
    }
    setForm({ ...form, introTags: [...current, trimmed] });
    setNewTag("");
  };

  useEffect(() => {
    singletonService
      .getProfile()
      .then((res) => {
        if (res.data.data) {
          setForm({
            ...res.data.data,
            introTags: res.data.data.introTags || [],
          });
        }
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

  const previewPhoto = form.profilePhotoUrl
    ? resolveAssetUrl(form.profilePhotoUrl)
    : "/images/nitesh-malviya.png";

  const initials = (form.fullName || "NM")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <AdminShell
      title="Profile Management"
      description="Manage identity, portrait photograph, contact details, and verified statistics."
    >
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 h-96 rounded-2xl bg-white border border-[#E2E8F0] animate-pulse" />
          <div className="lg:col-span-4 h-80 rounded-2xl bg-white border border-[#E2E8F0] animate-pulse" />
        </div>
      ) : (
        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Form Columns */}
          <div className="lg:col-span-8 space-y-6">
            {/* Core Identity */}
            <section className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-[#E2E8F0]">
                <div className="w-9 h-9 rounded-xl bg-[#F6EFE0] text-[#9F7A34] flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
                    Core Identity
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Displayed in the header, Hero section, footer, and resume PDF.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Professional Designation *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.designation}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    placeholder="e.g. Founder of TimePe Accounting Services"
                    className={INPUT_CLASS}
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {[
                      "Founder of TimePe Accounting Services",
                      "Founder & Principal Advisor — TimePe",
                      "Accounting & Finance Professional",
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setForm({ ...form, designation: preset })}
                        className={`text-[11px] px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                          form.designation === preset
                            ? "bg-[#0B192C] text-white border-[#0B192C]"
                            : "bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#B8924A]"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Experience Badge
                  </label>
                  <input
                    type="text"
                    value={form.experienceYears}
                    onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                    placeholder="e.g., 13+ Years"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Professional Tagline
                </label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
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
            </section>

            {/* Personal Introduction Text & Highlight Tags */}
            <section className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-[#E2E8F0]">
                <div className="w-9 h-9 rounded-xl bg-[#F6EFE0] text-[#9F7A34] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
                    Personal &amp; Professional Introduction &amp; Tags
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Displayed in the Professional Introduction section right below your Hero profile and on your profile cards.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Personal / Professional Introduction Text
                </label>
                <textarea
                  rows={4}
                  value={form.shortIntroduction}
                  onChange={(e) => setForm({ ...form, shortIntroduction: e.target.value })}
                  placeholder="Write your personal & professional introduction..."
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-3">
                <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569]">
                  Introduction Highlight Tags
                </label>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addIntroTag(newTag);
                      }
                    }}
                    placeholder="Add a tag (e.g., Years of Experience, Founder of Accounting)..."
                    className={INPUT_CLASS}
                  />
                  <button
                    type="button"
                    onClick={() => addIntroTag(newTag)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B192C] text-white text-xs font-semibold hover:bg-[#102542] transition shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Tag</span>
                  </button>
                </div>

                {/* Quick-Add Recommended Tags */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-[#64748B] mr-1">Quick add:</span>
                  {[
                    "Years of Experience",
                    "Founder of Accounting",
                    "Clarity and Ethics",
                    "GST & Tax Compliance",
                    "Financial Advisory",
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => addIntroTag(preset)}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:border-[#B8924A] hover:text-[#0B192C] transition cursor-pointer"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>

                {/* Active Tags List */}
                {(form.introTags || []).length === 0 ? (
                  <p className="text-xs text-[#64748B] py-3 text-center border border-dashed border-[#E2E8F0] rounded-xl">
                    No introduction tags added yet. Add tags above or click Quick add.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {(form.introTags || []).map((tag, idx) => (
                      <span
                        key={`${tag}-${idx}`}
                        className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full bg-[#F6EFE0] border border-[#E6D6B3] text-xs font-semibold text-[#0B192C]"
                      >
                        <span>{tag}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const next = (form.introTags || []).filter((_, i) => i !== idx);
                            setForm({ ...form, introTags: next });
                          }}
                          aria-label={`Remove ${tag}`}
                          className="p-0.5 rounded-full hover:bg-[#0B192C]/10 text-[#9F7A34] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Contact Details */}
            <section className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-[#E2E8F0]">
                <div className="w-9 h-9 rounded-xl bg-[#F6EFE0] text-[#9F7A34] flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
                    Contact Details
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Public contact details displayed on the Contact page and Footer.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Professional Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-manrope font-semibold uppercase tracking-wider text-[#475569] mb-1.5">
                  Office Address (Optional)
                </label>
                <input
                  type="text"
                  value={form.officeAddress}
                  onChange={(e) => setForm({ ...form, officeAddress: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
            </section>

            {/* Verified Stats */}
            <section className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F6EFE0] text-[#9F7A34] flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-editorial text-lg font-bold text-[#0B192C]">
                      Verified Experience Statistics
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Only display verified numbers approved by the owner.
                    </p>
                  </div>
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#0B192C] hover:border-[#B8924A] transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Stat</span>
                </button>
              </div>

              {(form.verifiedStats || []).length === 0 ? (
                <p className="text-xs text-[#64748B] py-4 text-center border border-dashed border-[#E2E8F0] rounded-xl">
                  No statistics added yet. Click &ldquo;Add Stat&rdquo; to create one.
                </p>
              ) : (
                <div className="space-y-3">
                  {(form.verifiedStats || []).map((stat, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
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
                        className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#B8924A]"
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
                        className="sm:col-span-3 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#B8924A]"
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
                        className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#B8924A]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = form.verifiedStats.filter((_, i) => i !== idx);
                          setForm({ ...form, verifiedStats: next });
                        }}
                        aria-label="Remove stat"
                        className="sm:col-span-1 p-2 text-red-600 hover:bg-red-50 rounded-lg flex items-center justify-center cursor-pointer transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Sticky Bottom Action Bar */}
            <div className="sticky bottom-20 lg:bottom-4 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E2E8F0] px-5 py-3.5 shadow-lg flex items-center justify-between gap-4">
              <p className="text-xs text-[#64748B] hidden sm:block">
                Changes update the live public portfolio immediately upon saving.
              </p>
              <button
                type="submit"
                disabled={saving}
                className="ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 transition shadow-xs cursor-pointer"
              >
                <Save className="w-4 h-4 text-[#C9A45C]" />
                <span>{saving ? "Saving..." : "Save Profile Changes"}</span>
              </button>
            </div>
          </div>

          {/* Right Live Preview Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl bg-[#0B192C] text-white overflow-hidden border border-[#1B365D] shadow-xl">
              <div className="px-5 py-3 border-b border-[#1B365D] flex items-center justify-between">
                <span className="text-[11px] font-manrope uppercase tracking-[0.18em] text-[#C9A45C] font-semibold">
                  Live Card Preview
                </span>
                {form.experienceYears && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C9A45C]/15 border border-[#C9A45C]/40 text-[11px] font-medium text-[#C9A45C]">
                    {form.experienceYears}
                  </span>
                )}
              </div>

              <div className="p-6 text-center space-y-4">
                {previewPhoto ? (
                  <img
                    src={previewPhoto}
                    alt={form.fullName || "Profile portrait"}
                    className="w-24 h-24 rounded-2xl object-cover mx-auto border-2 border-[#C9A45C]/60 shadow-md"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-2xl bg-[#102542] border-2 border-[#C9A45C]/50 flex items-center justify-center text-2xl font-bold text-[#C9A45C] mx-auto">
                    {initials}
                  </div>
                )}

                <div>
                  <h3 className="font-editorial text-xl font-bold text-white">
                    {form.fullName || "Nitesh Malviya"}
                  </h3>
                  <p className="text-xs font-manrope uppercase tracking-[0.15em] text-[#C9A45C] mt-1">
                    {form.designation || "Accounting & Finance Professional"}
                  </p>
                </div>

                {form.shortIntroduction && (
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {form.shortIntroduction}
                  </p>
                )}

                {form.introTags && form.introTags.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                    {form.introTags.map((tag, idx) => (
                      <span
                        key={`${tag}-${idx}`}
                        className="px-2.5 py-0.5 rounded-full bg-[#102542] border border-[#C9A45C]/35 text-[10px] font-medium text-[#C9A45C]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-[#1B365D] space-y-2 text-left text-xs text-slate-300">
                  {form.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                      <span className="truncate">{form.email}</span>
                    </div>
                  )}
                  {form.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                      <span className="truncate">{form.phone}</span>
                    </div>
                  )}
                  {form.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A45C] shrink-0" />
                      <span className="truncate">{form.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {form.verifiedStats && form.verifiedStats.length > 0 && (
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-3 shadow-xs">
                <p className="text-[11px] font-manrope uppercase tracking-[0.18em] text-[#9F7A34] font-semibold">
                  Stats Preview ({form.verifiedStats.length})
                </p>
                {form.verifiedStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 flex items-start justify-between gap-2"
                  >
                    <div>
                      <p className="text-[11px] text-[#64748B]">{stat.label || "Stat Label"}</p>
                      <p className="text-sm font-bold text-[#0B192C]">
                        {stat.value || "—"}
                      </p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#B8924A] shrink-0 mt-0.5" />
                  </div>
                ))}
              </div>
            )}
          </aside>
        </form>
      )}
    </AdminShell>
  );
}
