"use client";

import { Lock, Loader2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";
import { PasswordInput } from "@/components/admin/PasswordInput";
import { setAdminToken } from "@/lib/api";
import { authService } from "@/services";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await authService.login({ email: email.trim(), password });
      setAdminToken(res.data?.data?.token);
      toast.success("Welcome back to Admin Dashboard");
      router.replace("/admin");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Invalid credentials";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B192C] px-4 py-12">
      <div className="max-w-md w-full rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-[#0B192C] text-[#C9A45C] flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-editorial text-3xl font-bold text-[#0B192C]">
            Admin Sign In
          </h1>
          <p className="text-xs font-manrope uppercase tracking-[0.18em] text-[#64748B] mt-1">
            Nitesh Malviya Portfolio CMS
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="acneo51@gmail.com"
              className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base sm:text-sm focus:outline-none focus:border-[#B8924A]"
            />
          </div>

          <div>
            <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
              Password
            </label>
            <PasswordInput
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base sm:text-sm focus:outline-none focus:border-[#B8924A]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] transition disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Lock className="w-4 h-4" />
            )}
            <span>{submitting ? "Signing In..." : "Sign In to Dashboard"}</span>
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-[#64748B] hover:text-[#0B192C]">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
