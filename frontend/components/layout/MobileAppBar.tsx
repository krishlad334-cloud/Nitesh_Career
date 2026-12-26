"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  Compass,
  FolderKanban,
  GraduationCap,
  Home,
  Layers,
  LayoutGrid,
  Lightbulb,
  Mail,
  MessageSquareQuote,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

const CREDENTIALS_LINKS = [
  { label: "Education & Certifications", href: "/education", icon: GraduationCap },
  { label: "Skills & Expertise", href: "/expertise", icon: Layers },
  { label: "Professional Experience", href: "/experience", icon: Briefcase },
  { label: "Achievements & Milestones", href: "/achievements", icon: Award },
  { label: "Projects & Case Studies", href: "/projects", icon: FolderKanban },
];

const INSIGHTS_LINKS = [
  { label: "Life Lessons & Philosophy", href: "/journey", icon: Lightbulb },
  { label: "Testimonials & Reviews", href: "/testimonials", icon: MessageSquareQuote },
];

const APP_TABS = [
  { label: "Home", href: "/", icon: Home, exact: true },
  { label: "About", href: "/about", icon: User, exact: false },
  { label: "Career", href: "/career", icon: Compass, exact: false },
  { label: "Blog", href: "/blog", icon: BookOpen, exact: false },
];

export function MobileAppBar({
  showProjects = true,
  siteName = "Nitesh Malviya",
}: {
  showProjects?: boolean;
  siteName?: string;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const credentialLinks = showProjects
    ? CREDENTIALS_LINKS
    : CREDENTIALS_LINKS.filter((item) => item.href !== "/projects");

  const isActive = (href: string, exact = false) =>
    exact ? pathname === "/" : pathname.startsWith(href);

  const isSecondaryActive =
    !APP_TABS.some((t) => isActive(t.href, t.exact)) && pathname !== "/";

  return (
    <>
      {/* Mobile All-Tabs Bottom Sheet Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMenuOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-[#0B192C]/45 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-label="Mobile Navigation Menu"
              className="md:hidden fixed bottom-[calc(4.35rem+env(safe-area-inset-bottom))] left-2.5 right-2.5 z-50 rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-manrope font-semibold uppercase tracking-[0.18em] text-[#9F7A34]">
                    Navigation
                  </p>
                  <p className="font-editorial text-sm font-bold text-[#0B192C]">
                    {siteName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-xl bg-white border border-[#E2E8F0] text-[#0B192C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 space-y-4 max-h-[68dvh] overflow-y-auto overscroll-contain">
                <div>
                  <p className="px-1 mb-2 text-[10px] font-manrope font-semibold uppercase tracking-[0.18em] text-[#9F7A34]">
                    Credentials
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {credentialLinks.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className={`rounded-2xl border p-3 flex flex-col justify-between gap-2 min-h-[74px] transition active:scale-[0.98] ${
                            active
                              ? "bg-[#F6EFE0] border-[#C9A45C] text-[#0B192C]"
                              : "bg-[#F8FAFC] border-[#E2E8F0] text-[#0B192C] hover:border-[#B8924A]"
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                              active
                                ? "bg-[#0B192C] text-[#C9A45C]"
                                : "bg-white border border-[#E2E8F0] text-[#9F7A34]"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="text-xs font-semibold leading-snug line-clamp-2">
                            {item.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="px-1 mb-2 text-[10px] font-manrope font-semibold uppercase tracking-[0.18em] text-[#9F7A34]">
                    Insights &amp; Connect
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {INSIGHTS_LINKS.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className={`rounded-2xl border p-3 flex flex-col justify-between gap-2 min-h-[74px] transition active:scale-[0.98] ${
                            active
                              ? "bg-[#F6EFE0] border-[#C9A45C] text-[#0B192C]"
                              : "bg-[#F8FAFC] border-[#E2E8F0] text-[#0B192C] hover:border-[#B8924A]"
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                              active
                                ? "bg-[#0B192C] text-[#C9A45C]"
                                : "bg-white border border-[#E2E8F0] text-[#9F7A34]"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="text-xs font-semibold leading-snug line-clamp-2">
                            {item.label}
                          </span>
                        </Link>
                      );
                    })}
                    <Link
                      href="/contact"
                      onClick={() => setMenuOpen(false)}
                      className={`col-span-2 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs font-semibold transition active:scale-[0.98] ${
                        isActive("/contact")
                          ? "bg-[#F6EFE0] text-[#0B192C] border border-[#C9A45C]"
                          : "bg-[#0B192C] text-white"
                      }`}
                    >
                      <Mail className="w-4 h-4 text-[#C9A45C]" />
                      <span>Contact / Let&apos;s Connect</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Fixed Mobile Bottom App Tab Bar */}
      <nav
        aria-label="Mobile App Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-[#E2E8F0] shadow-[0_-8px_28px_rgba(11,25,44,0.08)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 items-center h-16 px-1.5">
          {APP_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = isActive(tab.href, tab.exact);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                onClick={() => setMenuOpen(false)}
                className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-all active:scale-95 ${
                  active
                    ? "text-[#0B192C]"
                    : "text-[#64748B] hover:text-[#0B192C]"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-0.5 w-6 h-0.5 rounded-full bg-[#B8924A]"
                  />
                )}
                <span
                  className={`w-10 h-6 rounded-full flex items-center justify-center transition-colors ${
                    active ? "bg-[#F6EFE0] text-[#9F7A34]" : "bg-transparent"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.3 : 1.9} />
                </span>
                <span
                  className={`text-[10px] leading-none font-manrope ${
                    active ? "font-bold text-[#0B192C]" : "font-medium"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Open all tabs menu"
            aria-expanded={menuOpen}
            className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-all active:scale-95 cursor-pointer ${
              menuOpen || isSecondaryActive
                ? "text-[#0B192C]"
                : "text-[#64748B] hover:text-[#0B192C]"
            }`}
          >
            {(menuOpen || isSecondaryActive) && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 w-6 h-0.5 rounded-full bg-[#B8924A]"
              />
            )}
            <span
              className={`w-10 h-6 rounded-full flex items-center justify-center transition-colors ${
                menuOpen || isSecondaryActive
                  ? "bg-[#F6EFE0] text-[#9F7A34]"
                  : "bg-transparent"
              }`}
            >
              {menuOpen ? (
                <X className="w-[18px] h-[18px]" strokeWidth={2.2} />
              ) : (
                <LayoutGrid className="w-[18px] h-[18px]" strokeWidth={isSecondaryActive ? 2.3 : 1.9} />
              )}
            </span>
            <span
              className={`text-[10px] leading-none font-manrope ${
                menuOpen || isSecondaryActive ? "font-bold text-[#0B192C]" : "font-medium"
              }`}
            >
              More
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
