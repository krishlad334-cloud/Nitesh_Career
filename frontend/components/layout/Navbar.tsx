"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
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

const INSIGHTS_DROPDOWN = [
  { label: "Life Lessons & Philosophy", href: "/journey" },
  { label: "Testimonials & Reviews", href: "/testimonials" },
];

const ALL_MOBILE_LINKS = [
  ...PRIMARY_LINKS,
  ...CREDENTIALS_DROPDOWN,
  ...INSIGHTS_DROPDOWN,
  { label: "Blog", href: "/blog" },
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
  const [dropdownOpen, setDropdownOpen] = useState<"credentials" | "insights" | null>(
    null
  );
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 16;
    if (next !== scrolled) setScrolled(next);
  });

  const profileName = profile?.fullName === "Nitesh Marwaria" ? "Nitesh Malviya" : profile?.fullName;
  const siteName = profileName || settings?.siteName || "Nitesh Malviya";
  const tagline = profile?.designation || settings?.siteTagline || "Founder, TimePe Accounting Services";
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

  const mobileLinks = showProjects
    ? ALL_MOBILE_LINKS
    : ALL_MOBILE_LINKS.filter((item) => item.href !== "/projects");

  return (
    <header
      className={`${
        isSticky ? "fixed" : "absolute"
      } top-0 left-0 right-0 z-40 px-3 sm:px-6 lg:px-10 pt-3 pb-1 pointer-events-none`}
    >
      <div
        className={`w-full max-w-[1380px] mx-auto pointer-events-auto rounded-2xl border backdrop-blur-xl transition-all duration-300 px-3 sm:px-6 ${
          scrolled
            ? "bg-white/92 border-[#CBD5E1] shadow-[0_14px_38px_rgba(11,25,44,0.14)]"
            : "bg-white/88 border-white/60 shadow-[0_8px_30px_rgba(11,25,44,0.12)]"
        }`}
      >
        <div className="relative min-h-[64px] sm:min-h-[68px] py-2 flex items-center justify-between gap-2.5 sm:gap-4 xl:gap-6">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 flex-1 xl:flex-none">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={siteName}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover border border-[#E2E8F0] shadow-xs group-hover:scale-105 transition-transform duration-200 shrink-0"
              />
            ) : (
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0B192C] text-[#C9A45C] flex items-center justify-center font-editorial font-bold text-xs sm:text-sm tracking-wider shadow-xs group-hover:scale-105 transition-transform duration-200 shrink-0">
                {initials || "NM"}
              </div>
            )}
            <div className="leading-tight min-w-0 flex-1 xl:flex-initial overflow-hidden">
              <span className="block font-editorial font-bold text-sm sm:text-lg text-[#0B192C] group-hover:text-[#9F7A34] transition-colors truncate">
                {siteName}
              </span>
              <span className="block text-[9px] sm:text-[11px] font-manrope uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#64748B] truncate sm:max-w-[260px]">
                {tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-1 shrink-0"
            aria-label="Primary Navigation"
          >
            {PRIMARY_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "text-[#0B192C] font-semibold"
                      : "text-[#475569] hover:text-[#0B192C] hover:bg-[#F8FAFC]/80"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#F6EFE0] border border-[#E6D6B3]/80 -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}

            {/* Dropdown for Credentials & Experience */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => setDropdownOpen("credentials")}
              onMouseLeave={() => setDropdownOpen(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setDropdownOpen((v) => (v === "credentials" ? null : "credentials"))
                }
                aria-expanded={dropdownOpen === "credentials"}
                className={`relative inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  credentialLinks.some((c) => isActive(c.href))
                    ? "text-[#0B192C] font-semibold"
                    : "text-[#475569] hover:text-[#0B192C] hover:bg-[#F8FAFC]/80"
                }`}
              >
                {credentialLinks.some((c) => isActive(c.href)) && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#F6EFE0] border border-[#E6D6B3]/80 -z-10"
                  />
                )}
                <span className="relative z-10">Credentials</span>
                <ChevronDown
                  className={`relative z-10 w-4 h-4 shrink-0 transition-transform duration-200 ${
                    dropdownOpen === "credentials" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen === "credentials" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full pt-3 w-64"
                  >
                    <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-[#E2E8F0] shadow-xl p-2">
                      {credentialLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setDropdownOpen(null)}
                          className={`block px-3.5 py-2.5 rounded-xl text-sm transition ${
                            isActive(sub.href)
                              ? "text-[#0B192C] bg-[#F6EFE0] font-semibold"
                              : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B192C] hover:translate-x-0.5"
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

            {/* Dropdown for Insights (Blog, Life Lessons, Testimonials) */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => setDropdownOpen("insights")}
              onMouseLeave={() => setDropdownOpen(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setDropdownOpen((v) => (v === "insights" ? null : "insights"))
                }
                aria-expanded={dropdownOpen === "insights"}
                className={`relative inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  INSIGHTS_DROPDOWN.some((c) => isActive(c.href))
                    ? "text-[#0B192C] font-semibold"
                    : "text-[#475569] hover:text-[#0B192C] hover:bg-[#F8FAFC]/80"
                }`}
              >
                {INSIGHTS_DROPDOWN.some((c) => isActive(c.href)) && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#F6EFE0] border border-[#E6D6B3]/80 -z-10"
                  />
                )}
                <span className="relative z-10">Insights</span>
                <ChevronDown
                  className={`relative z-10 w-4 h-4 shrink-0 transition-transform duration-200 ${
                    dropdownOpen === "insights" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen === "insights" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full pt-3 w-64"
                  >
                    <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-[#E2E8F0] shadow-xl p-2">
                      {INSIGHTS_DROPDOWN.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setDropdownOpen(null)}
                          className={`block px-3.5 py-2.5 rounded-xl text-sm transition ${
                            isActive(sub.href)
                              ? "text-[#0B192C] bg-[#F6EFE0] font-semibold"
                              : "text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0B192C] hover:translate-x-0.5"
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

            <Link
              href="/blog"
              className={`relative px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive("/blog")
                  ? "text-[#0B192C] font-semibold"
                  : "text-[#475569] hover:text-[#0B192C] hover:bg-[#F8FAFC]/80"
              }`}
            >
              {isActive("/blog") && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#F6EFE0] border border-[#E6D6B3]/80 -z-10"
                />
              )}
              <span className="relative z-10">Blog</span>
            </Link>
          </nav>

          <Link
            href="/contact"
            className="hidden xl:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B192C] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#102542] hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-xs hover:shadow-md"
          >
            Let&apos;s Connect
          </Link>

          {/* Mobile / Tablet / Small-Laptop Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden w-11 h-11 inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/90 text-[#0B192C] hover:border-[#C9A45C] hover:text-[#9F7A34] transition shrink-0 shadow-xs cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="xl:hidden fixed inset-0 bg-[#0B192C]/35 backdrop-blur-xs -z-10 pointer-events-auto"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="xl:hidden mt-2 w-full max-w-[1380px] mx-auto pointer-events-auto rounded-2xl border border-[#E2E8F0] bg-white/98 backdrop-blur-xl shadow-2xl overflow-hidden"
            >
              <div className="p-4 space-y-4 max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain">
                <div>
                  <p className="px-3 mb-1.5 text-[10px] font-manrope font-semibold uppercase tracking-[0.18em] text-[#9F7A34]">
                    Main
                  </p>
                  <div className="grid grid-cols-1 gap-1">
                    {[...PRIMARY_LINKS, { label: "Blog", href: "/blog" }].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                          isActive(item.href)
                            ? "bg-[#F6EFE0] text-[#0B192C] font-semibold border border-[#E6D6B3]"
                            : "text-[#334155] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="px-3 mb-1.5 text-[10px] font-manrope font-semibold uppercase tracking-[0.18em] text-[#9F7A34]">
                    Credentials
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {credentialLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                          isActive(item.href)
                            ? "bg-[#F6EFE0] text-[#0B192C] font-semibold border border-[#E6D6B3]"
                            : "text-[#334155] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="px-3 mb-1.5 text-[10px] font-manrope font-semibold uppercase tracking-[0.18em] text-[#9F7A34]">
                    Insights
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {INSIGHTS_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                          isActive(item.href)
                            ? "bg-[#F6EFE0] text-[#0B192C] font-semibold border border-[#E6D6B3]"
                            : "text-[#334155] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E2E8F0]">
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] transition"
                  >
                    Let&apos;s Connect
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
