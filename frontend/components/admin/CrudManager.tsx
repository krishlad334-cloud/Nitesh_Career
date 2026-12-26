"use client";

import { Edit3, Eye, EyeOff, Plus, Search, Trash2, X } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { MediaUploadButton } from "@/components/admin/MediaUploadButton";
import type { ApiResponse } from "@/types";

export interface FieldConfig {
  name: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "number"
    | "select"
    | "boolean"
    | "stringList"
    | "media";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  folder?: string;
  accept?: string;
}

interface CrudService<T> {
  list: (params?: Record<string, string | number | boolean | undefined>) => Promise<{
    data: ApiResponse<T[]>;
  }>;
  create: (payload: Partial<T>) => Promise<{ data: ApiResponse<T> }>;
  update: (id: string, payload: Partial<T>) => Promise<{ data: ApiResponse<T> }>;
  remove: (id: string) => Promise<{ data: ApiResponse<null> }>;
}

export function CrudManager<T extends { _id: string }>({
  service,
  itemLabel,
  fields,
  titleField,
  subtitleField,
  badgeField,
  visibilityField = "isPublished" as keyof T,
  visibilityLabel = "Published",
  filterOptions,
  filterKey = "category",
  defaultValues = {},
}: {
  service: CrudService<T>;
  itemLabel: string;
  fields: FieldConfig[];
  titleField: keyof T;
  subtitleField?: keyof T;
  badgeField?: keyof T;
  visibilityField?: keyof T;
  visibilityLabel?: string;
  filterOptions?: string[];
  filterKey?: string;
  defaultValues?: Record<string, unknown>;
}) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterValue, setFilterValue] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);
  const [formState, setFormState] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<T | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchItems = useCallback(async () => {
    try {
      const params: Record<string, string | number> = {
        scope: "admin",
        page,
        limit: 10,
      };
      if (search.trim()) params.search = search.trim();
      if (filterValue !== "all") params[filterKey] = filterValue;

      const res = await service.list(params);
      setItems(res.data.data || []);
      setTotalPages(res.data.meta?.totalPages || 1);
    } catch {
      toast.error(`Failed to load ${itemLabel} records`);
    } finally {
      setLoading(false);
    }
  }, [service, itemLabel, page, search, filterValue, filterKey]);

  useEffect(() => {
    const id = setTimeout(() => {
      void fetchItems();
    }, 0);
    return () => clearTimeout(id);
  }, [fetchItems]);

  const openCreate = () => {
    setEditingItem(null);
    const initial: Record<string, unknown> = { ...defaultValues };
    for (const f of fields) {
      if (initial[f.name] === undefined) {
        if (f.type === "boolean") initial[f.name] = true;
        else if (f.type === "number") initial[f.name] = 0;
        else if (f.type === "stringList") initial[f.name] = "";
        else if (f.type === "select") initial[f.name] = f.options?.[0] || "";
        else initial[f.name] = "";
      }
    }
    setFormState(initial);
    setModalOpen(true);
  };

  const openEdit = (item: T) => {
    setEditingItem(item);
    const next: Record<string, unknown> = {};
    for (const f of fields) {
      const raw = (item as unknown as Record<string, unknown>)[f.name];
      if (f.type === "stringList") {
        next[f.name] = Array.isArray(raw) ? raw.join("\n") : "";
      } else {
        next[f.name] = raw ?? "";
      }
    }
    setFormState(next);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: Record<string, unknown> = {};
      for (const f of fields) {
        const val = formState[f.name];
        if (f.type === "stringList") {
          payload[f.name] = String(val || "")
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean);
        } else if (f.type === "number") {
          payload[f.name] = Number(val) || 0;
        } else {
          payload[f.name] = val;
        }
      }

      if (editingItem) {
        await service.update(editingItem._id, payload as Partial<T>);
        toast.success(`${itemLabel} updated`);
      } else {
        await service.create(payload as Partial<T>);
        toast.success(`${itemLabel} created`);
      }
      setModalOpen(false);
      fetchItems();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        `Failed to save ${itemLabel}`;
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisibility = async (item: T) => {
    const currentVal = Boolean((item as unknown as Record<string, unknown>)[String(visibilityField)]);
    try {
      await service.update(item._id, {
        [visibilityField]: !currentVal,
      } as Partial<T>);
      toast.success(
        !currentVal ? `${itemLabel} marked as ${visibilityLabel}` : `${itemLabel} hidden`
      );
      fetchItems();
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await service.remove(deleteTarget._id);
      toast.success(`${itemLabel} deleted`);
      setDeleteTarget(null);
      fetchItems();
    } catch {
      toast.error(`Failed to delete ${itemLabel}`);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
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
              placeholder={`Search ${itemLabel.toLowerCase()}...`}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:outline-none focus:border-[#B8924A]"
            />
          </div>
          {filterOptions && (
            <select
              value={filterValue}
              onChange={(e) => {
                setFilterValue(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
            >
              <option value="all">All Categories</option>
              {filterOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          )}
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-medium hover:bg-[#102542] transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add {itemLabel}</span>
        </button>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-[#64748B]">Loading...</div>
        ) : items.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#64748B]">
            No {itemLabel.toLowerCase()} records found.
          </div>
        ) : (
          <>
            {/* Mobile App Card List */}
            <div className="md:hidden divide-y divide-[#E2E8F0]">
              {items.map((item) => {
                const isVisible = Boolean(
                  (item as unknown as Record<string, unknown>)[String(visibilityField)]
                );
                return (
                  <div key={`mob-${item._id}`} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-[#0B192C] leading-snug">
                          {String(item[titleField] || "")}
                        </p>
                        {subtitleField && item[subtitleField] && (
                          <p className="text-xs text-[#64748B] mt-0.5 line-clamp-2">
                            {String(item[subtitleField])}
                          </p>
                        )}
                      </div>
                      {badgeField && (
                        <span className="px-2 py-0.5 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-[11px] font-medium shrink-0">
                          {String(item[badgeField] || "")}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleToggleVisibility(item)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer ${
                          isVisible
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {isVisible ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" />
                        )}
                        <span>{isVisible ? visibilityLabel : "Hidden"}</span>
                      </button>

                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B192C] text-white text-xs font-medium cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="p-1.5 rounded-lg border border-[#E2E8F0] text-red-600 hover:bg-red-50 cursor-pointer"
                          aria-label="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
                    <th className="px-5 py-3.5">Title / Name</th>
                    {badgeField && <th className="px-5 py-3.5">Category / Stage</th>}
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {items.map((item) => {
                    const isVisible = Boolean(
                      (item as unknown as Record<string, unknown>)[String(visibilityField)]
                    );
                    return (
                      <tr key={item._id} className="hover:bg-[#F8FAFC]/60">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#0B192C]">
                            {String(item[titleField] || "")}
                          </p>
                          {subtitleField && item[subtitleField] && (
                            <p className="text-xs text-[#64748B] mt-0.5">
                              {String(item[subtitleField])}
                            </p>
                          )}
                        </td>
                        {badgeField && (
                          <td className="px-5 py-4">
                            <span className="px-2.5 py-1 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-xs font-medium">
                              {String(item[badgeField] || "")}
                            </span>
                          </td>
                        )}
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => handleToggleVisibility(item)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer ${
                              isVisible
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {isVisible ? (
                              <Eye className="w-3.5 h-3.5" />
                            ) : (
                              <EyeOff className="w-3.5 h-3.5" />
                            )}
                            <span>{isVisible ? visibilityLabel : "Hidden"}</span>
                          </button>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEdit(item)}
                              className="p-2 rounded-lg border border-[#E2E8F0] text-[#0B192C] hover:border-[#B8924A] cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(item)}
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

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-w-2xl w-full bg-white rounded-2xl border border-[#E2E8F0] max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-editorial text-2xl font-bold text-[#0B192C]">
                {editingItem ? `Edit ${itemLabel}` : `New ${itemLabel}`}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#F8FAFC]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {fields.map((f) => {
                const val = formState[f.name];
                if (f.type === "boolean") {
                  return (
                    <label
                      key={f.name}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(val)}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, [f.name]: e.target.checked }))
                        }
                        className="w-4 h-4 accent-[#0B192C]"
                      />
                      <span>{f.label}</span>
                    </label>
                  );
                }

                if (f.type === "media") {
                  return (
                    <div key={f.name}>
                      <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                        {f.label}
                      </label>
                      <MediaUploadButton
                        value={String(val || "")}
                        onChange={(url) =>
                          setFormState((prev) => ({ ...prev, [f.name]: url }))
                        }
                        folder={f.folder || "portfolio"}
                        accept={f.accept}
                      />
                    </div>
                  );
                }

                if (f.type === "select") {
                  return (
                    <div key={f.name}>
                      <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                        {f.label} {f.required ? "*" : ""}
                      </label>
                      <select
                        required={f.required}
                        value={String(val || "")}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, [f.name]: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                      >
                        {(f.options || []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (f.type === "textarea" || f.type === "stringList") {
                  return (
                    <div key={f.name}>
                      <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                        {f.label} {f.required ? "*" : ""}
                      </label>
                      <textarea
                        rows={f.type === "stringList" ? 3 : 4}
                        required={f.required}
                        placeholder={
                          f.placeholder ||
                          (f.type === "stringList" ? "One item per line" : "")
                        }
                        value={String(val || "")}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, [f.name]: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                      />
                    </div>
                  );
                }

                return (
                  <div key={f.name}>
                    <label className="block text-xs font-manrope font-semibold uppercase tracking-wider text-[#334155] mb-1.5">
                      {f.label} {f.required ? "*" : ""}
                    </label>
                    <input
                      type={f.type === "number" ? "number" : "text"}
                      required={f.required}
                      placeholder={f.placeholder}
                      value={String(val ?? "")}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, [f.name]: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm"
                    />
                  </div>
                );
              })}

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-lg border border-[#E2E8F0] text-sm font-medium text-[#334155] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-semibold hover:bg-[#102542] disabled:opacity-60 cursor-pointer"
                >
                  {saving ? "Saving..." : editingItem ? "Save Changes" : `Create ${itemLabel}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete ${itemLabel}`}
        description={`Are you sure you want to delete "${
          deleteTarget ? String(deleteTarget[titleField] || "") : ""
        }"?`}
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
