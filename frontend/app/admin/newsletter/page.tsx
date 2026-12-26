"use client";

import { Search, Trash2, Users } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { newsletterService } from "@/services";
import type { NewsletterSubscriberItem } from "@/types";
import { formatDate } from "@/utils/format";

export default function AdminNewsletterPage() {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriberItem[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<NewsletterSubscriberItem | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  const loadSubscribers = useCallback(async () => {
    try {
      const res = await newsletterService.list({
        status: statusFilter,
        ...(search.trim() ? { search: search.trim() } : {}),
        limit: 50,
      });
      setSubscribers(res.data.data || []);
    } catch {
      toast.error("Failed to load subscribers");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadSubscribers();
    }, 0);
    return () => clearTimeout(id);
  }, [loadSubscribers]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await newsletterService.remove(deleteTarget._id);
      toast.success("Subscriber removed");
      setDeleteTarget(null);
      loadSubscribers();
    } catch {
      toast.error("Failed to remove subscriber");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminShell
      title="Newsletter Subscribers"
      description="Manage subscribed readers and track opt-in / opt-out status."
    >
      <div className="space-y-6">
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
          Subscribers are stored securely in MongoDB. Automated outbound newsletter delivery should only be enabled once an email transport provider (SMTP / Resend / SES) is configured in Website Settings.
        </div>

        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subscriber email..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
          >
            <option value="all">All Subscribers</option>
            <option value="subscribed">Active Subscribed</option>
            <option value="unsubscribed">Unsubscribed</option>
          </select>
        </div>

        <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#64748B]">Loading...</div>
          ) : subscribers.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#64748B] flex flex-col items-center gap-2">
              <Users className="w-8 h-8 opacity-40" />
              <span>No newsletter subscribers found.</span>
            </div>
          ) : (
            <>
              {/* Mobile Card View */}
              <div className="md:hidden divide-y divide-[#E2E8F0]">
                {subscribers.map((sub) => (
                  <div key={`mob-${sub._id}`} className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-[#0B192C] truncate">{sub.email}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${
                            sub.status === "subscribed"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {sub.status}
                        </span>
                        <span className="text-[11px] text-[#64748B]">
                          {formatDate(sub.subscribedAt)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(sub)}
                      className="p-2 rounded-lg border border-[#E2E8F0] text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                      aria-label={`Remove ${sub.email}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-manrope uppercase tracking-wider text-[#64748B]">
                    <tr>
                      <th className="px-5 py-3.5">Email Address</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Subscribed Date</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {subscribers.map((sub) => (
                      <tr key={sub._id}>
                        <td className="px-5 py-4 font-medium text-[#0B192C]">
                          {sub.email}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                              sub.status === "subscribed"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {sub.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-xs text-[#64748B]">
                          {formatDate(sub.subscribedAt)}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(sub)}
                            className="p-2 rounded-lg border border-[#E2E8F0] text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove Subscriber"
        description={`Remove "${deleteTarget?.email || ""}" from the newsletter list?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
