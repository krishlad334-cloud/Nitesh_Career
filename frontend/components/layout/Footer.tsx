"use client";

import { ArrowUp, ExternalLink, Mail, Send } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "sonner";
import { resolveAssetUrl } from "@/lib/api";
import { newsletterService } from "@/services";
import type { Profile, WebsiteSettings } from "@/types";

export function Footer({
  profile,
  settings,
}: {
  profile: Profile | null;
  settings: WebsiteSettings | null;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const currentYear = new Date().getFullYear();
  const fullName = profile?.fullName || settings?.siteName || "Nitesh Malviya";
  const designation =
    profile?.designation || settings?.siteTagline || "Accounting & Finance Professional";
  const bio =
    settings?.footerBio ||
    profile?.shortIntroduction ||
    "Accounting and finance professional with ~13 years of experience.";
  const photoUrl = profile?.profilePhotoUrl
    ? resolveAssetUrl(profile.profilePhotoUrl)
    : "/images/nitesh-malviya.png";

  const quickLinks =
    settings?.footerQuickLinks && settings.footerQuickLinks.length > 0
      ? settings.footerQuickLinks.filter((l) => l.isVisible)
      : [
          { label: "About Me", href: "/about", isVisible: true },
          { label: "Career Journey", href: "/career", isVisible: true },
          { label: "Education", href: "/education", isVisible: true },
          { label: "Expertise", href: "/expertise", isVisible: true },
          { label: "Experience", href: "/experience", isVisible: true },
          { label: "Achievements", href: "/achievements", isVisible: true },
          { label: "Blog", href: "/blog", isVisible: true },
          { label: "Life Lessons", href: "/journey", isVisible: true },
          { label: "Testimonials", href: "/testimonials", isVisible: true },
          { label: "Contact", href: "/contact", isVisible: true },
        ];

  const socialLinks = (profile?.socialLinks || []).filter((s) => s.isVisible);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await newsletterService.subscribe(email.trim());
      toast.success(res.data.message || "Subscribed successfully");
      setEmail("");
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Unable to subscribe right now.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B192C] text-slate-200 border-t border-[#1B365D] mt-auto">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Identity Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={fullName}
                  className="w-12 h-12 rounded-full object-cover border border-[#C9A45C]/40"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-[#102542] border border-[#C9A45C]/40 flex items-center justify-center font-editorial font-bold text-[#C9A45C] text-lg">
                  {fullName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
              )}
              <div>
                <h3 className="font-editorial text-xl font-bold text-white">
                  {fullName}
                </h3>
                <p className="text-xs font-manrope uppercase tracking-[0.15em] text-[#C9A45C]">
                  {designation}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{bio}</p>

            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-sm text-[#C9A45C] hover:text-white transition"
              >
                <Mail className="w-4 h-4" />
                <span>{profile.email}</span>
              </a>
            )}
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-4">
            <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C] mb-4">
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C] mb-3">
                Connect Online
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {profile?.linkedInUrl && (
                  <a
                    href={profile.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102542] border border-[#1B365D] text-xs font-medium text-slate-200 hover:border-[#C9A45C] hover:text-white transition"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {socialLinks
                  .filter((s) => s.platform.toLowerCase() !== "linkedin")
                  .map((s) => (
                    <a
                      key={`${s.platform}-${s.url}`}
                      href={s.url}
                      target={s.url.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102542] border border-[#1B365D] text-xs font-medium text-slate-200 hover:border-[#C9A45C] hover:text-white transition"
                    >
                      <span>{s.label}</span>
                    </a>
                  ))}
              </div>
            </div>

            {settings?.newsletterEnabled !== false && (
              <div>
                <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C] mb-2">
                  Insights Newsletter
                </h4>
                <p className="text-xs text-slate-400 mb-3">
                  Receive occasional updates when new accounting and career articles are published.
                </p>
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Newsletter email address"
                    className="flex-1 min-w-0 px-3.5 py-2 rounded-lg bg-[#102542] border border-[#1B365D] text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#C9A45C]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-3.5 py-2 rounded-lg bg-[#B8924A] text-white text-sm font-medium hover:bg-[#9F7A34] transition inline-flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Join</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1B365D] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {settings?.copyrightText || `${fullName}. All rights reserved.`}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition">
              Terms & Conditions
            </Link>
            <Link href="/admin" className="hover:text-[#C9A45C] transition">
              Admin
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-[#C9A45C] transition cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
