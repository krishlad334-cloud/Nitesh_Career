import React from "react";
import { Footer } from "@/components/layout/Footer";
import { MobileAppBar } from "@/components/layout/MobileAppBar";
import { Navbar } from "@/components/layout/Navbar";
import {
  FloatingWhatsAppButton,
  PublicMain,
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
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <ScrollProgressBar />
      <Navbar profile={profile} settings={settings} />
      <PublicMain>{children}</PublicMain>
      <Footer profile={profile} settings={settings} />
      <FloatingWhatsAppButton phone={profile?.phone} fullName={profile?.fullName} />
      <MobileAppBar
        showProjects={settings?.showProjectsNav !== false}
        siteName={profile?.fullName || settings?.siteName || "Nitesh Malviya"}
      />
    </div>
  );
}
