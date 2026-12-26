"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronRight,
  Compass,
  FileCheck2,
  FileText,
  FolderKanban,
  GraduationCap,
  HeartHandshake,
  Home,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Search,
  Settings,
  Share2,
  ShieldCheck,
  User,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { clearAdminToken, getAdminToken } from "@/lib/api";
import { analyticsService, authService } from "@/services";
import type { AdminUser } from "@/types";

const SIDEBAR_GROUPS = [
  {
    group: "Overview",
    items: [
      { label: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
    ],
  },
  {
    group: "Identity & Pages",
    items: [
      { label: "Profile Management", href: "/admin/profile", icon: User },
      { label: "Home Page Management", href: "/admin/home", icon: Home },
      { label: "About Me Management", href: "/admin/about", icon: HeartHandshake },
      { label: "Resume Management", href: "/admin/resume", icon: FileCheck2 },
    ],
  },
  {
    group: "Credentials & Work",
    items: [
      { label: "Career Journey", href: "/admin/career", icon: Compass },
      { label: "Education Management", href: "/admin/education", icon: GraduationCap },
      { label: "Skills & Expertise", href: "/admin/skills", icon: Layers },
      { label: "Professional Experience", href: "/admin/experience", icon: Briefcase },
      { label: "Achievements & Milestones", href: "/admin/achievements", icon: Award },
      { label: "Projects & Case Studies", href: "/admin/projects", icon: FolderKanban },
    ],
  },
  {
    group: "Publishing & Inbox",
    items: [
      { label: "Blog Management", href: "/admin/blogs", icon: BookOpen },
      { label: "Life Lessons & Philosophy", href: "/admin/life-lessons", icon: Lightbulb },
      { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
      { label: "Contact Messages", href: "/admin/messages", icon: Mail },
      { label: "Newsletter Subscribers", href: "/admin/newsletter", icon: Users },
      { label: "Media Library", href: "/admin/media", icon: ImageIcon },
    ],
  },
  {
    group: "Site & Security",
    items: [
      { label: "SEO Management", href: "/admin/seo", icon: Search },
      { label: "Social Links", href: "/admin/social-links", icon: Share2 },
      { label: "Footer Management", href: "/admin/footer", icon: FileText },
      { label: "Website Settings", href: "/admin/settings", icon: Settings },
      { label: "Admin Account Settings", href: "/admin/account", icon: ShieldCheck },
    ],
  },
];

export function AdminShell({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuQuery, setMenuQuery] = useState("");
  const [unreadCount, setUnreadCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    const tabToken = getAdminToken();
    if (!tabToken) {
      clearAdminToken();
      router.replace("/admin/login");
      return () => {
        active = false;
      };
    }

    authService
      .me()
      .then((res) => {
        if (!active) return;
        setAdmin(res.data.data);
        analyticsService
          .getDashboard()
          .then((dash) => {
            if (active) setUnreadCount(dash.data?.data?.counts?.unreadMessages ?? 0);
          })
          .catch(() => undefined);
      })
      .catch(() => {
        if (!active) return;
        clearAdminToken();
        router.replace("/admin/login");
      });
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = async () => {
    try {
      await authService.logout();
      clearAdminToken();
      toast.success("Logged out");
      router.replace("/admin/login");
    } catch {
      clearAdminToken();
      router.replace("/admin/login");
    }
  };

  const filteredGroups = useMemo(() => {
    const q = menuQuery.trim().toLowerCase();
    if (!q) return SIDEBAR_GROUPS;
    return SIDEBAR_GROUPS.map((grp) => ({
      ...grp,
      items: grp.items.filter((item) => item.label.toLowerCase().includes(q)),
    })).filter((grp) => grp.items.length > 0);
  }, [menuQuery]);

  const adminInitials = (admin?.name || "NM")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0B192C] text-slate-200 border-r border-[#162C4A]">
      {/* Brand Header */}
      <div className="px-5 py-4 border-b border-[#1B365D] flex items-center justify-between gap-3 shrink-0">
        <Link href="/admin" className="flex items-center gap-3 min-w-0 group">
          <div className="w-9 h-9 rounded-xl bg-[#102542] border border-[#C9A45C]/40 text-[#C9A45C] flex items-center justify-center font-bold text-xs tracking-wider shrink-0">
            {adminInitials}
          </div>
          <div className="min-w-0">
            <p className="font-editorial text-sm font-bold text-white truncate group-hover:text-[#C9A45C] transition-colors">
              Admin Console
            </p>
            <p className="text-[10px] font-manrope uppercase tracking-[0.16em] text-[#C9A45C] truncate">
              Nitesh Malviya CMS
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-[#102542] hover:text-white cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Filter */}
      <div className="px-3.5 pt-3 pb-2 shrink-0">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={menuQuery}
            onChange={(e) => setMenuQuery(e.target.value)}
            placeholder="Quick find module..."
            className="w-full pl-8 pr-7 py-2 rounded-xl bg-[#102542] border border-[#1B365D] text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#C9A45C] transition"
          />
          {menuQuery && (
            <button
              type="button"
              onClick={() => setMenuQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Clear filter"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Grouped Navigation */}
      <nav className="flex-1 overflow-y-auto admin-scrollbar px-3 py-2 space-y-5">
        {filteredGroups.map((section) => (
          <div key={section.group}>
            <p className="px-3 mb-1.5 text-[10px] font-manrope font-semibold uppercase tracking-[0.18em] text-slate-400">
              {section.group}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`group flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      active
                        ? "bg-[#B8924A] text-white font-semibold shadow-sm"
                        : "text-slate-300 hover:bg-[#102542] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active
                            ? "text-white"
                            : "text-slate-400 group-hover:text-[#C9A45C]"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      {item.href === "/admin/messages" && unreadCount > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                            active
                              ? "bg-white text-[#0B192C]"
                              : "bg-[#B8924A] text-white"
                          }`}
                        >
                          {unreadCount}
                        </span>
                      )}
                      {active && <ChevronRight className="w-3.5 h-3.5 opacity-90" />}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Admin User Footer */}
      <div className="p-3.5 border-t border-[#1B365D] bg-[#081221]/60 space-y-2.5 shrink-0">
        <div className="flex items-center gap-2.5 px-1">
          <div className="w-8 h-8 rounded-full bg-[#102542] border border-[#C9A45C]/40 text-[#C9A45C] flex items-center justify-center text-xs font-bold shrink-0">
            {adminInitials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">{admin?.name}</p>
            <p className="text-[11px] text-slate-400 truncate">{admin?.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#102542] border border-[#1B365D] text-xs font-medium text-slate-200 hover:border-red-400/70 hover:text-red-300 hover:bg-red-950/30 transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">
      {/* Desktop Sidebar (fixed full viewport height) */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-40 w-72">
        {sidebarContent}
      </aside>

      {/* Mobile Admin All-Modules Bottom Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-[#081221]/60 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-label="Admin Modules Menu"
              className="lg:hidden fixed bottom-[calc(4.35rem+env(safe-area-inset-bottom))] left-2.5 right-2.5 z-50 rounded-3xl bg-[#0B192C] text-slate-200 border border-[#1B365D] shadow-2xl overflow-hidden flex flex-col max-h-[75dvh]"
            >
              {/* Top User + Close Bar */}
              <div className="px-4 py-3 border-b border-[#1B365D] bg-[#081221]/80 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#102542] border border-[#C9A45C]/40 text-[#C9A45C] flex items-center justify-center text-xs font-bold shrink-0">
                    {adminInitials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-editorial text-sm font-bold text-white truncate">
                      {admin?.name || "Admin Console"}
                    </p>
                    <p className="text-[10px] font-manrope uppercase tracking-[0.14em] text-[#C9A45C] truncate">
                      All CMS Modules
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-xl bg-[#102542] border border-[#1B365D] text-slate-200 hover:text-white cursor-pointer shrink-0"
                  aria-label="Close admin menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Search Filter */}
              <div className="px-4 pt-3 pb-2 shrink-0">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={menuQuery}
                    onChange={(e) => setMenuQuery(e.target.value)}
                    placeholder="Quick find module..."
                    className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#102542] border border-[#1B365D] text-base sm:text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#C9A45C]"
                  />
                  {menuQuery && (
                    <button
                      type="button"
                      onClick={() => setMenuQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                      aria-label="Clear filter"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Scrollable Box-Grid Modules (2 Boxes Per Row) */}
              <div className="flex-1 overflow-y-auto overscroll-contain admin-scrollbar px-3.5 pb-3.5 space-y-4">
                {filteredGroups.map((section) => (
                  <div key={`mob-${section.group}`}>
                    <p className="px-1 mb-2 text-[10px] font-manrope font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">
                      {section.group}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {section.items.map((item) => {
                        const Icon = item.icon;
                        const active =
                          item.href === "/admin"
                            ? pathname === "/admin"
                            : pathname.startsWith(item.href);

                        return (
                          <Link
                            key={`mob-${item.href}`}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`rounded-2xl border p-3 flex flex-col justify-between gap-2.5 min-h-[78px] transition active:scale-[0.98] ${
                              active
                                ? "bg-[#B8924A] border-[#C9A45C] text-white shadow-sm"
                                : "bg-[#102542]/80 border-[#1B365D] text-slate-200 hover:border-[#C9A45C]/50 hover:bg-[#102542]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 w-full">
                              <span
                                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                                  active
                                    ? "bg-white/20 text-white"
                                    : "bg-[#0B192C] border border-[#1B365D] text-[#C9A45C]"
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                              {item.href === "/admin/messages" && unreadCount > 0 && (
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                                    active
                                      ? "bg-white text-[#0B192C]"
                                      : "bg-[#B8924A] text-white"
                                  }`}
                                >
                                  {unreadCount}
                                </span>
                              )}
                            </div>
                            <span className="text-xs font-semibold leading-snug line-clamp-2">
                              {item.label}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Sign Out Footer */}
              <div className="px-4 py-3 border-t border-[#1B365D] bg-[#081221]/90 flex items-center justify-between gap-3 shrink-0">
                <p className="text-xs text-slate-400 truncate min-w-0">
                  {admin?.email}
                </p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#102542] border border-[#1B365D] text-xs font-semibold text-red-300 hover:border-red-400/70 transition cursor-pointer shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col lg:pl-72">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 shadow-[0_2px_10px_rgba(11,25,44,0.03)]">
          <div className="w-full max-w-[1320px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span
                aria-hidden="true"
                className="w-1 h-8 sm:h-10 rounded-full bg-gradient-to-b from-[#C9A45C] to-[#9F7A34] shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[10px] font-manrope uppercase tracking-[0.18em] text-[#9F7A34] font-semibold">
                  <span>Admin Workspace</span>
                  {pathname !== "/admin" && (
                    <>
                      <span className="text-[#CBD5E1]">•</span>
                      <span className="truncate text-[#64748B]">{title}</span>
                    </>
                  )}
                </div>
                <h1 className="font-editorial text-lg sm:text-xl font-bold text-[#0B192C] truncate leading-snug">
                  {title}
                </h1>
                {description && (
                  <p className="text-xs text-[#64748B] truncate hidden sm:block">
                    {description}
                  </p>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[1320px] mx-auto"
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Mobile Admin App Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Admin Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B192C]/96 backdrop-blur-xl border-t border-[#1B365D] shadow-[0_-8px_28px_rgba(8,18,33,0.35)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 items-center h-16 px-1.5">
          {[
            { label: "Home", href: "/admin", icon: LayoutDashboard, exact: true },
            { label: "Profile", href: "/admin/profile", icon: User, exact: false },
            { label: "Blogs", href: "/admin/blogs", icon: BookOpen, exact: false },
            { label: "Inbox", href: "/admin/messages", icon: Mail, exact: false },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = tab.exact
              ? pathname === tab.href
              : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-all active:scale-95 ${
                  active ? "text-[#C9A45C]" : "text-slate-300 hover:text-white"
                }`}
              >
                <span
                  className={`relative w-10 h-6 rounded-full flex items-center justify-center transition-colors ${
                    active ? "bg-[#B8924A]/20 text-[#C9A45C]" : "bg-transparent"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.3 : 1.9} />
                  {tab.href === "/admin/messages" && unreadCount > 0 && (
                    <span className="absolute -top-0.5 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#B8924A] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </span>
                <span
                  className={`text-[10px] leading-none font-manrope ${
                    active ? "font-bold text-[#C9A45C]" : "font-medium"
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            className={`relative flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-all active:scale-95 cursor-pointer ${
              mobileOpen ||
              (pathname !== "/admin" &&
                !pathname.startsWith("/admin/profile") &&
                !pathname.startsWith("/admin/blogs") &&
                !pathname.startsWith("/admin/messages"))
                ? "text-[#C9A45C]"
                : "text-slate-300 hover:text-white"
            }`}
            aria-label="All admin modules"
          >
            <span
              className={`w-10 h-6 rounded-full flex items-center justify-center transition-colors ${
                mobileOpen ||
                (pathname !== "/admin" &&
                  !pathname.startsWith("/admin/profile") &&
                  !pathname.startsWith("/admin/blogs") &&
                  !pathname.startsWith("/admin/messages"))
                  ? "bg-[#B8924A]/20 text-[#C9A45C]"
                  : "bg-transparent"
              }`}
            >
              {mobileOpen ? (
                <X className="w-[18px] h-[18px]" strokeWidth={2.2} />
              ) : (
                <Menu className="w-[18px] h-[18px]" strokeWidth={2} />
              )}
            </span>
            <span
              className={`text-[10px] leading-none font-manrope ${
                mobileOpen ? "font-bold text-[#C9A45C]" : "font-medium"
              }`}
            >
              Menu
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
