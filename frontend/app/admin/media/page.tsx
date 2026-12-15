"use client";

import { Copy, FileText, Loader2, Search, Trash2, Upload } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { resolveAssetUrl } from "@/lib/api";
import { mediaService } from "@/services";
import type { MediaItem } from "@/types";
import { formatBytes } from "@/utils/format";

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<MediaItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadMedia = useCallback(async () => {
    try {
      const res = await mediaService.list({
        limit: 40,
        ...(category !== "all" ? { category } : {}),
        ...(search.trim() ? { search: search.trim() } : {}),
      });
      setItems(res.data.data || []);
    } catch {
      toast.error("Failed to load Media Library");
    } finally {
      setLoading(false);
    }
  }, [category, search]);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadMedia();
    }, 0);
    return () => clearTimeout(id);
  }, [loadMedia]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size exceeds 10 MB maximum");
      return;
    }
    setUploading(true);
    setProgress(0);
    try {
      await mediaService.upload(
        file,
        {
          folder: "library",
          category: category === "all" ? "general" : category,
          altText: file.name,
        },
        setProgress
      );
      toast.success("Media uploaded");
      loadMedia();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "Upload failed";
      toast.error(msg);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await mediaService.remove(deleteTarget._id);
      toast.success("Media deleted");
      setDeleteTarget(null);
      loadMedia();
    } catch {
      toast.error("Failed to delete media");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminShell
      title="Media Library"
      description="Upload, preview, search, and manage images and PDF documents."
    >
      <div className="space-y-6">
        <div className="rounded-2xl bg-white border border-[#E7E4DC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search filenames or alt text..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#E7E4DC] bg-[#FAF9F6] text-sm"
            >
              <option value="all">All Categories</option>
              <option value="general">General</option>
              <option value="profile">Profile</option>
              <option value="blog">Blog</option>
              <option value="resume">Resume</option>
              <option value="certificates">Certificates</option>
            </select>
          </div>

          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] cursor-pointer shrink-0">
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{uploading ? `Uploading ${progress}%` : "Upload Image / PDF"}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,application/pdf"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-[#64748B]">Loading media...</div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#E7E4DC] p-12 text-center text-sm text-[#64748B]">
            No media files uploaded yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {items.map((item) => (
              <div
                key={item._id}
                className="rounded-2xl bg-white border border-[#E7E4DC] overflow-hidden flex flex-col justify-between"
              >
                {item.resourceType === "raw" ? (
                  <a
                    href={resolveAssetUrl(item.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-44 bg-[#FAF9F6] flex flex-col items-center justify-center text-[#9F7A34] p-4"
                  >
                    <FileText className="w-10 h-10 mb-2" />
                    <span className="text-xs font-semibold">Open PDF</span>
                  </a>
                ) : (
                  <img
                    src={resolveAssetUrl(item.url)}
                    alt={item.altText || item.filename}
                    className="w-full h-44 object-cover border-b border-[#E7E4DC]"
                  />
                )}
                <div className="p-4 space-y-2">
                  <p className="font-semibold text-xs text-[#0B192C] truncate">
                    {item.filename}
                  </p>
                  <p className="text-[11px] text-[#64748B]">
                    {formatBytes(item.sizeBytes)} • {item.category}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(resolveAssetUrl(item.url));
                        toast.success("URL copied");
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] hover:text-[#B8924A] cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy URL</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                      title="Delete file"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Media File"
        description={`Permanently delete "${deleteTarget?.filename || ""}" from storage?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
