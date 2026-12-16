import React from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
  FloatingBackToTop,
  ScrollProgressBar,
} from "@/components/shared/MotionPrimitives";
import { serverFetchApi } from "@/lib/api";
import type { Profile, WebsiteSettings } from "@/types";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, settings] = await Promise.all([
    serverFetchApi<Profile | null>("/profile", null),
    serverFetchApi<WebsiteSettings | null>("/settings", null),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      <ScrollProgressBar />
      <Navbar profile={profile} settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer profile={profile} settings={settings} />
      <FloatingBackToTop />
    </div>
  );
}
