"use client";

import { useParams } from "next/navigation";
import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogForm } from "@/components/admin/BlogForm";

export default function EditBlogPage() {
  const params = useParams<{ id: string }>();
  return (
    <AdminShell
      title="Edit Blog Article"
      description="Update article content, SEO metadata, or publication status."
    >
      <BlogForm blogId={params.id} />
    </AdminShell>
  );
}
