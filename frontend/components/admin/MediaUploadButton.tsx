"use client";

import { FolderOpen, Loader2, Upload, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { resolveAssetUrl } from "@/lib/api";
import { mediaService } from "@/services";
import type { MediaItem } from "@/types";

export function MediaUploadButton({
  value,
  onChange,
  folder = "portfolio",
  category = "general",
  accept = "image/jpeg,image/png,image/webp,image/avif,application/pdf",
  label = "Upload File",
}: {
  value?: string;
  onChange: (url: string) => void;
  folder?: string;
  category?: string;
  accept?: string;
  label?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [libraryItems, setLibraryItems] = useState<MediaItem[]>([]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size exceeds 10 MB limit.");
      return;
    }
    setUploading(true);
    setProgress(0);
    try {
      const res = await mediaService.upload(
        file,
        { folder, category, altText: file.name },
        setProgress
      );
      onChange(res.data.data.url);
      toast.success("File uploaded successfully");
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

  useEffect(() => {
    if (!libraryOpen) return;
    mediaService
      .list({ limit: 30 })
      .then((res) => setLibraryItems(res.data.data || []))
      .catch(() => toast.error("Failed to load Media Library"));
  }, [libraryOpen]);

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B192C] text-white text-xs font-medium hover:bg-[#102542] transition cursor-pointer">
          {uploading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Upload className="w-3.5 h-3.5" />
          )}
          <span>{uploading ? `Uploading ${progress}%` : label}</span>
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>

        <button
          type="button"
          onClick={() => setLibraryOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E7E4DC] bg-white text-xs font-medium text-[#334155] hover:border-[#B8924A] cursor-pointer"
        >
          <FolderOpen className="w-3.5 h-3.5" />
          <span>Choose from Library</span>
        </button>

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-xs text-red-600 hover:underline cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {value && (
        <div className="flex items-center gap-3 p-2 rounded-lg bg-[#FAF9F6] border border-[#E7E4DC]">
          {value.toLowerCase().endsWith(".pdf") ? (
            <span className="text-xs font-medium text-[#0B192C] truncate">
              PDF: {value}
            </span>
          ) : (
            <>
              <img
                src={resolveAssetUrl(value)}
                alt="Uploaded preview"
                className="w-12 h-12 rounded object-cover border border-[#E7E4DC]"
              />
              <span className="text-xs text-[#64748B] truncate flex-1">{value}</span>
            </>
          )}
        </div>
      )}

      {libraryOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setLibraryOpen(false)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl border border-[#E7E4DC] p-6 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-editorial text-xl font-bold text-[#0B192C]">
                Select from Media Library
              </h3>
              <button
                type="button"
                onClick={() => setLibraryOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#FAF9F6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {libraryItems.length === 0 ? (
              <p className="text-sm text-[#64748B] py-8 text-center">
                No uploaded files in the library yet.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {libraryItems.map((item) => (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => {
                      onChange(item.url);
                      setLibraryOpen(false);
                    }}
                    className="rounded-xl border border-[#E7E4DC] p-2 text-left hover:border-[#B8924A] transition cursor-pointer"
                  >
                    {item.resourceType === "raw" ? (
                      <div className="h-24 rounded bg-[#FAF9F6] flex items-center justify-center text-xs font-semibold text-[#9F7A34]">
                        PDF Document
                      </div>
                    ) : (
                      <img
                        src={resolveAssetUrl(item.url)}
                        alt={item.altText || item.filename}
                        className="w-full h-24 object-cover rounded"
                      />
                    )}
                    <p className="text-xs text-[#334155] truncate mt-1.5">
                      {item.filename}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
