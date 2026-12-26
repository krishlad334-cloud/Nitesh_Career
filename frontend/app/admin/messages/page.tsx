"use client";

import {
  Archive,
  ArrowLeft,
  Check,
  Mail,
  MailOpen,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { contactService } from "@/services";
import type { ContactMessageItem } from "@/types";
import { formatDate } from "@/utils/format";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [selected, setSelected] = useState<ContactMessageItem | null>(null);
  const [statusFilter, setStatusFilter] = useState("inbox");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<ContactMessageItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadMessages = useCallback(async () => {
    try {
      const res = await contactService.list({
        status: statusFilter === "inbox" ? undefined : statusFilter,
        ...(search.trim() ? { search: search.trim() } : {}),
        limit: 50,
      });
      const rows = res.data.data || [];
      setMessages(rows);
      if (selected) {
        const refreshed = rows.find((m) => m._id === selected._id) || null;
        setSelected(refreshed);
      }
    } catch {
      toast.error("Failed to load contact messages");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search, selected]);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadMessages();
    }, 0);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, search]);

  const updateStatus = async (
    item: ContactMessageItem,
    patch: { isRead?: boolean; isImportant?: boolean; isArchived?: boolean }
  ) => {
    try {
      const res = await contactService.update(item._id, patch);
      const updated = res.data.data;
      setMessages((prev) => prev.map((m) => (m._id === updated._id ? updated : m)));
      if (selected?._id === updated._id) setSelected(updated);
      toast.success("Message updated");
    } catch {
      toast.error("Failed to update message");
    }
  };

  const handleSelectMessage = async (msg: ContactMessageItem) => {
    setSelected(msg);
    if (!msg.isRead) {
      await updateStatus(msg, { isRead: true });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await contactService.remove(deleteTarget._id);
      toast.success("Message deleted");
      if (selected?._id === deleteTarget._id) setSelected(null);
      setDeleteTarget(null);
      loadMessages();
    } catch {
      toast.error("Failed to delete message");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminShell
      title="Contact Messages Inbox"
      description="Review, prioritize, archive, and manage visitor enquiries."
    >
      <div className="space-y-5">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { key: "inbox", label: "Active Inbox" },
              { key: "unread", label: "Unread" },
              { key: "important", label: "Important" },
              { key: "archived", label: "Archived" },
              { key: "all", label: "All" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  statusFilter === tab.key
                    ? "bg-[#0B192C] text-white"
                    : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 sm:flex-initial sm:min-w-[240px]">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sender or subject..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-base sm:text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Message List */}
          <div
            className={`lg:col-span-5 rounded-2xl bg-white border border-[#E2E8F0] divide-y divide-[#E2E8F0] overflow-hidden ${
              selected ? "hidden lg:block" : "block"
            }`}
          >
            {loading ? (
              <div className="p-8 text-center text-sm text-[#64748B]">Loading...</div>
            ) : messages.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#64748B]">
                No messages in this view.
              </div>
            ) : (
              messages.map((msg) => (
                <button
                  key={msg._id}
                  type="button"
                  onClick={() => handleSelectMessage(msg)}
                  className={`w-full text-left p-4 transition cursor-pointer ${
                    selected?._id === msg._id
                      ? "bg-[#F6EFE0]/60"
                      : "hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-[#9F7A34]">
                      {msg.enquiryType}
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      {formatDate(msg.createdAt)}
                    </span>
                  </div>
                  <p
                    className={`text-sm truncate ${
                      !msg.isRead ? "font-bold text-[#0B192C]" : "font-medium text-[#334155]"
                    }`}
                  >
                    {msg.subject}
                  </p>
                  <p className="text-xs text-[#64748B] truncate mt-0.5">
                    {msg.fullName} — {msg.email}
                  </p>
                </button>
              ))
            )}
          </div>

          {/* Detail View */}
          <div
            className={`lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 min-h-[360px] ${
              selected ? "block" : "hidden lg:block"
            }`}
          >
            {selected && (
              <div className="lg:hidden mb-4 pb-3 border-b border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] hover:text-[#9F7A34] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Inbox</span>
                </button>
              </div>
            )}
            {!selected ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 text-[#64748B]">
                <Mail className="w-10 h-10 mb-3 opacity-40" />
                <p className="text-sm">Select a message from the list to view details.</p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <span className="px-2.5 py-0.5 rounded bg-[#F6EFE0] text-[#9F7A34] text-xs font-semibold">
                      {selected.enquiryType}
                    </span>
                    <h2 className="font-editorial text-2xl font-bold text-[#0B192C] mt-2">
                      {selected.subject}
                    </h2>
                    <p className="text-sm text-[#475569] mt-1">
                      From <strong>{selected.fullName}</strong> ({selected.email})
                      {selected.phone ? ` • ${selected.phone}` : ""}
                    </p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Received {formatDate(selected.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateStatus(selected, { isRead: !selected.isRead })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium cursor-pointer"
                    >
                      {selected.isRead ? (
                        <>
                          <Mail className="w-3.5 h-3.5" />
                          <span>Mark Unread</span>
                        </>
                      ) : (
                        <>
                          <MailOpen className="w-3.5 h-3.5" />
                          <span>Mark Read</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        updateStatus(selected, { isImportant: !selected.isImportant })
                      }
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                        selected.isImportant
                          ? "bg-amber-50 border-amber-300 text-amber-800"
                          : "border-[#E2E8F0] text-[#334155]"
                      }`}
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>{selected.isImportant ? "Important" : "Mark Important"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        updateStatus(selected, { isArchived: !selected.isArchived })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium cursor-pointer"
                    >
                      {selected.isArchived ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Unarchive</span>
                        </>
                      ) : (
                        <>
                          <Archive className="w-3.5 h-3.5" />
                          <span>Archive</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(selected)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 text-sm text-[#1E293B] leading-relaxed whitespace-pre-line">
                  {selected.message}
                </div>

                <a
                  href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B192C] text-white text-xs font-semibold hover:bg-[#102542]"
                >
                  Reply via Email
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Message"
        description={`Delete enquiry "${deleteTarget?.subject || ""}" from ${deleteTarget?.email || ""}?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
