"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { resolveAssetUrl } from "@/lib/api";
import type { Profile, WebsiteSettings } from "@/types";

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
  { label: "Career Journey", href: "/career" },
];

const CREDENTIALS_DROPDOWN = [
  { label: "Education & Certifications", href: "/education" },
  { label: "Skills & Expertise", href: "/expertise" },
  { label: "Professional Experience", href: "/experience" },
  { label: "Achievements & Milestones", href: "/achievements" },
  { label: "Projects & Case Studies", href: "/projects" },
];

const INSIGHTS_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Life Lessons", href: "/journey" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({
  profile,
  settings,
}: {
  profile: Profile | null;
  settings: WebsiteSettings | null;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const profileName = profile?.fullName === "Nitesh Marwaria" ? "Nitesh Malviya" : profile?.fullName;
  const siteName = profileName || settings?.siteName || "Nitesh Malviya";
  const tagline = profile?.designation || settings?.siteTagline || "Accounting & Finance";
  const logoUrl = settings?.logoUrl ? resolveAssetUrl(settings.logoUrl) : "";
  const isSticky = settings?.stickyNavbar !== false;
  const showProjects = settings?.showProjectsNav !== false;

  const credentialLinks = showProjects
    ? CREDENTIALS_DROPDOWN
    : CREDENTIALS_DROPDOWN.filter((item) => item.href !== "/projects");

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const initials = siteName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header
      className={`${
        isSticky ? "sticky top-0" : "relative"
      } z-40 border-b border-white/60 bg-[#FAF9F6]/70 backdrop-blur-xl shadow-[0_4px_24px_rgba(11,25,44,0.08)]`}
    >
      <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="relative min-h-[72px] py-3 flex items-center justify-between gap-4 xl:gap-8">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={siteName}
                className="w-11 h-11 rounded-xl object-cover border border-[#E7E4DC] shadow-sm shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded-xl bg-[#0B192C] text-[#C9A45C] flex items-center justify-center font-editorial font-bold text-base tracking-wider shadow-sm shrink-0">
                {initials || "NM"}
              </div>
            )}
            <div className="leading-tight min-w-0">
              <span className="block font-editorial font-bold text-lg text-[#0B192C] group-hover:text-[#9F7A34] transition whitespace-nowrap">
                {siteName}
              </span>
              <span className="block text-[11px] font-manrope uppercase tracking-[0.14em] text-[#64748B] whitespace-nowrap truncate max-w-[220px]">
                {tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex flex-1 items-center justify-evenly gap-0 rounded-2xl border border-white/70 bg-white/55 px-3 py-2 shadow-[0_8px_30px_rgba(11,25,44,0.08)] backdrop-blur-xl" aria-label="Primary Navigation">
            {PRIMARY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2.5 border-b-2 border-transparent text-sm font-medium whitespace-nowrap shrink-0 transition ${
                  isActive(item.href)
                    ? "text-[#9F7A34] border-[#C9A45C] font-semibold"
                    : "text-[#334155] hover:text-[#0B192C]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Dropdown for Credentials & Experience */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 border-b-2 border-transparent text-sm font-medium whitespace-nowrap shrink-0 transition cursor-pointer ${
                  credentialLinks.some((c) => isActive(c.href))
                    ? "text-[#9F7A34] border-[#C9A45C] font-semibold"
                    : "text-[#334155] hover:text-[#0B192C]"
                }`}
              >
                <span>Credentials</span>
                <ChevronDown className="w-4 h-4 shrink-0" />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full pt-2 w-64"
                  >
                    <div className="rounded-xl bg-white border border-[#E7E4DC] shadow-xl p-2">
                      {credentialLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setDropdownOpen(false)}
                          className={`block px-3.5 py-2.5 text-sm transition ${
                            isActive(sub.href)
                              ? "text-[#9F7A34] bg-[#F6EFE0] font-semibold"
                              : "text-[#334155] hover:bg-[#FAF9F6] hover:text-[#0B192C]"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {INSIGHTS_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2.5 border-b-2 border-transparent text-sm font-medium whitespace-nowrap shrink-0 transition ${
                  isActive(item.href)
                    ? "text-[#9F7A34] border-[#C9A45C] font-semibold"
                    : "text-[#334155] hover:text-[#0B192C]"
                }`}
              >
                {item.label}
              </Link>
            ))}

          </nav>

          <Link
            href="/contact"
            className="hidden xl:inline-flex ml-3 px-4 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#102542] transition shadow-sm"
          >
            Let&apos;s Connect
          </Link>

          {/* Mobile / Tablet / Small-Laptop Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2.5 rounded-xl border border-[#E7E4DC] bg-white text-[#0B192C] hover:border-[#C9A45C] hover:text-[#9F7A34] transition shrink-0 shadow-sm"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="xl:hidden overflow-hidden border-t border-white/70 bg-white/70 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              {[...PRIMARY_LINKS, ...credentialLinks, ...INSIGHTS_LINKS].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive(item.href)
                      ? "bg-[#0B192C] text-white"
                      : "text-[#334155] hover:bg-[#FAF9F6]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
