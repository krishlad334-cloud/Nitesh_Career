"use client";

import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { clearAdminToken, getAdminToken } from "@/lib/api";
import { authService } from "@/services";

function AdminAuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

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
      .then(() => {
        if (active) setAuthorized(true);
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

  if (!authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 rounded-full border-2 border-[#E2E8F0] border-t-[#0B192C] animate-spin mx-auto" />
          <p className="text-xs font-manrope uppercase tracking-[0.2em] text-[#64748B]">
            Verifying Admin Session...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return <AdminAuthGate>{children}</AdminAuthGate>;
}
