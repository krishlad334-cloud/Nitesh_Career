"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogForm } from "@/components/admin/BlogForm";

export default function NewBlogPage() {
  return (
    <AdminShell
      title="Write New Article"
      description="Create, format, preview, schedule, or publish a blog article."
    >
      <BlogForm />
    </AdminShell>
  );
}
