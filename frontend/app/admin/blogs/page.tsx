"use client";

import { Edit3, ExternalLink, Plus, Search, Trash2 } from "lucide-react";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell } from "@/components/admin/AdminShell";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { blogService } from "@/services";
import type { BlogCategory, BlogPost } from "@/types";
import { formatDate } from "@/utils/format";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [blogsRes, catRes] = await Promise.all([
        blogService.list({
          scope: "admin",
          page,
          limit: 10,
          status: statusFilter,
          ...(search.trim() ? { search: search.trim() } : {}),
        }),
        blogService.listCategories(),
      ]);
      setBlogs(blogsRes.data.data || []);
      setTotalPages(blogsRes.data.meta?.totalPages || 1);
      setCategories(catRes.data.data || []);
    } catch {
      toast.error("Failed to load blogs");
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, search]);

  useEffect(() => {
    const id = setTimeout(() => {
      void loadData();
    }, 0);
    return () => clearTimeout(id);
  }, [loadData]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await blogService.remove(deleteTarget._id);
      toast.success("Article deleted");
      setDeleteTarget(null);
      loadData();
    } catch {
      toast.error("Failed to delete article");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminShell
      title="Blog Management"
      description={`Manage articles, drafts, scheduled publications (${categories.length} categories).`}
    >
      <div className="space-y-6">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search articles..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
            </select>
          </div>

          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Write New Article</span>
          </Link>
        </div>

        <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden">
          {loading ? (
            <div className="p-10 text-center text-sm text-[#64748B]">Loading articles...</div>
          ) : blogs.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#64748B]">
              No blog articles found.
            </div>
          ) : (
            <>
              {/* Mobile App Card List */}
              <div className="md:hidden divide-y divide-[#E2E8F0]">
                {blogs.map((blog) => {
                  const catName =
                    typeof blog.category === "object" && blog.category
                      ? blog.category.name
                      : "—";
                  return (
                    <div key={`mob-${blog._id}`} className="p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-[11px] font-semibold">
                          {catName}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                            blog.status === "published"
                              ? "bg-emerald-50 text-emerald-700"
                              : blog.status === "scheduled"
                                ? "bg-amber-50 text-amber-800"
                                : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {blog.status}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[#0B192C] leading-snug">
                          {blog.title}
                        </p>
                        <p className="text-[11px] text-[#64748B] mt-0.5">
                          {formatDate(blog.publishedAt || blog.scheduledAt || blog.updatedAt)}
                        </p>
                      </div>
                      <div className="flex items-center justify-end gap-2 pt-1">
                        {blog.status === "published" && (
                          <Link
                            href={`/blog/${blog.slug}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-[#475569]"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>View</span>
                          </Link>
                        )}
                        <Link
                          href={`/admin/blogs/${blog._id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B192C] text-white text-xs font-medium"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(blog)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-medium text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-manrope uppercase tracking-wider text-[#64748B]">
                    <tr>
                      <th className="px-5 py-3.5">Title</th>
                      <th className="px-5 py-3.5">Category</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Date</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {blogs.map((blog) => {
                      const catName =
                        typeof blog.category === "object" && blog.category
                          ? blog.category.name
                          : "—";
                      return (
                        <tr key={blog._id} className="hover:bg-[#F8FAFC]/60">
                          <td className="px-5 py-4">
                            <p className="font-semibold text-[#0B192C]">{blog.title}</p>
                            <p className="text-xs text-[#64748B] mt-0.5">/blog/{blog.slug}</p>
                          </td>
                          <td className="px-5 py-4 text-xs font-medium text-[#334155]">
                            {catName}
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                                blog.status === "published"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : blog.status === "scheduled"
                                    ? "bg-amber-50 text-amber-800"
                                    : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {blog.status}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-xs text-[#64748B]">
                            {formatDate(blog.publishedAt || blog.scheduledAt || blog.updatedAt)}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              {blog.status === "published" && (
                                <Link
                                  href={`/blog/${blog.slug}`}
                                  target="_blank"
                                  className="p-2 rounded-lg border border-[#E2E8F0] text-[#64748B] hover:text-[#0B192C]"
                                  title="View Live"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </Link>
                              )}
                              <Link
                                href={`/admin/blogs/${blog._id}`}
                                className="p-2 rounded-lg border border-[#E2E8F0] text-[#0B192C] hover:border-[#B8924A]"
                                title="Edit"
                              >
                                <Edit3 className="w-4 h-4" />
                              </Link>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(blog)}
                                className="p-2 rounded-lg border border-[#E2E8F0] text-red-600 hover:bg-red-50 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-xs text-[#64748B]">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Article"
        description={`Are you sure you want to permanently delete "${deleteTarget?.title || ""}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
