"use client";

import {
  Award,
  BookOpen,
  Briefcase,
  Compass,
  ExternalLink,
  FileCheck2,
  FileText,
  FolderKanban,
  Globe,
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
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { authService } from "@/services";
import type { AdminUser } from "@/types";

const SIDEBAR_ITEMS = [
  { label: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Profile Management", href: "/admin/profile", icon: User },
  { label: "Home Page Management", href: "/admin/home", icon: Home },
  { label: "About Me Management", href: "/admin/about", icon: HeartHandshake },
  { label: "Career Journey", href: "/admin/career", icon: Compass },
  { label: "Education Management", href: "/admin/education", icon: GraduationCap },
  { label: "Skills & Expertise", href: "/admin/skills", icon: Layers },
  { label: "Professional Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Achievements & Milestones", href: "/admin/achievements", icon: Award },
  { label: "Blog Management", href: "/admin/blogs", icon: BookOpen },
  { label: "Life Lessons & Philosophy", href: "/admin/life-lessons", icon: Lightbulb },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
  { label: "Contact Messages", href: "/admin/messages", icon: Mail },
  { label: "Projects & Case Studies", href: "/admin/projects", icon: FolderKanban },
  { label: "Resume Management", href: "/admin/resume", icon: FileCheck2 },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
  { label: "Newsletter Subscribers", href: "/admin/newsletter", icon: Users },
  { label: "SEO Management", href: "/admin/seo", icon: Search },
  { label: "Social Links", href: "/admin/social-links", icon: Share2 },
  { label: "Footer Management", href: "/admin/footer", icon: FileText },
  { label: "Website Settings", href: "/admin/settings", icon: Settings },
  { label: "Admin Account Settings", href: "/admin/account", icon: ShieldCheck },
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
  const [checking, setChecking] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let active = true;
    authService
      .me()
      .then((res) => {
        if (!active) return;
        setAdmin(res.data.data);
        setChecking(false);
      })
      .catch(() => {
        if (!active) return;
        router.replace("/admin/login");
      });
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = async () => {
    try {
      await authService.logout();
      toast.success("Logged out");
      router.replace("/admin/login");
    } catch {
      router.replace("/admin/login");
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6]">
        <div className="text-center space-y-3">
          <div className="w-9 h-9 rounded-full border-2 border-[#E7E4DC] border-t-[#0B192C] animate-spin mx-auto" />
          <p className="text-xs font-manrope uppercase tracking-[0.2em] text-[#64748B]">
            Verifying Admin Session...
          </p>
        </div>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0B192C] text-slate-200">
      <div className="p-5 border-b border-[#1B365D] flex items-center justify-between">
        <div>
          <p className="font-editorial text-lg font-bold text-white">
            Admin Console
          </p>
          <p className="text-[11px] font-manrope uppercase tracking-[0.16em] text-[#C9A45C]">
            Nitesh Malviya CMS
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1 rounded text-slate-300 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {SIDEBAR_ITEMS.map((item) => {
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
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition ${
                active
                  ? "bg-[#B8924A] text-white font-semibold"
                  : "text-slate-300 hover:bg-[#102542] hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#1B365D] space-y-2.5">
        <div className="text-xs">
          <p className="font-semibold text-white truncate">{admin?.name}</p>
          <p className="text-slate-400 truncate">{admin?.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#102542] border border-[#1B365D] text-xs font-medium text-slate-200 hover:border-red-400 hover:text-red-300 transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FAF9F6]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-72 h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E7E4DC] px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#E7E4DC] text-[#0B192C]"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-editorial text-xl sm:text-2xl font-bold text-[#0B192C] truncate">
                {title}
              </h1>
              {description && (
                <p className="text-xs text-[#64748B] truncate">{description}</p>
              )}
            </div>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-xs font-semibold text-[#0B192C] hover:border-[#B8924A] shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#B8924A]" />
            <span>View Public Site</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
