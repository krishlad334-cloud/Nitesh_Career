"use client";

import { BookOpen, Compass, Home, Mail, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const APP_TABS = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: User },
  { label: "Career", href: "/career", icon: Compass },
  { label: "Blog", href: "/blog", icon: BookOpen },
  { label: "Contact", href: "/contact", icon: Mail },
];

export function MobileAppBar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      aria-label="Mobile App Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-[#E2E8F0] shadow-[0_-8px_28px_rgba(11,25,44,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1.5">
        {APP_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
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
      </div>
    </nav>
  );
}
