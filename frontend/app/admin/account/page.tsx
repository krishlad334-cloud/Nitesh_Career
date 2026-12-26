"use client";

import { KeyRound, Save } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { PasswordInput } from "@/components/admin/PasswordInput";
import { authService } from "@/services";

export default function AdminAccountPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingAccount, setSavingAccount] = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  useEffect(() => {
    authService
      .me()
      .then((res) => {
        setName(res.data.data.name);
        setEmail(res.data.data.email);
      })
      .catch(() => undefined);
  }, []);

  const handleUpdateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAccount(true);
    try {
      await authService.updateAccount({ name, email });
      toast.success("Admin account details updated");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Failed to update account";
      toast.error(msg);
    } finally {
      setSavingAccount(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirmation do not match");
      return;
    }
    setSavingPass(true);
    try {
      await authService.changePassword({ currentPassword, newPassword });
      toast.success("Password updated successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Failed to change password";
      toast.error(msg);
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <AdminShell
      title="Admin Account Settings"
      description="Manage your administrator credentials and security password."
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <form
          onSubmit={handleUpdateAccount}
          className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4"
        >
          <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
            Account Details
          </h2>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
              Administrator Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
              Login Email *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={savingAccount}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{savingAccount ? "Saving..." : "Update Account"}</span>
          </button>
        </form>

        <form
          onSubmit={handleChangePassword}
          className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4"
        >
          <h2 className="font-editorial text-xl font-bold text-[#0B192C]">
            Change Password
          </h2>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
              Current Password *
            </label>
            <PasswordInput
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
              New Password (min 8 characters) *
            </label>
            <PasswordInput
              required
              minLength={8}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#334155] mb-1">
              Confirm New Password *
            </label>
            <PasswordInput
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={savingPass}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B8924A] text-white text-sm font-semibold hover:bg-[#9F7A34] disabled:opacity-60 cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span>{savingPass ? "Updating..." : "Update Password"}</span>
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
