"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CrudManager, type FieldConfig } from "@/components/admin/CrudManager";
import { projectService } from "@/services";
import type { ProjectItem } from "@/types";

const FIELDS: FieldConfig[] = [
  { name: "title", label: "Project Title", type: "text", required: true },
  { name: "category", label: "Category", type: "text", required: true, placeholder: "e.g., Accounting Systems, Compliance" },
  { name: "organizationOrClient", label: "Organization / Client (keep confidential if needed)", type: "text" },
  { name: "description", label: "Summary Description", type: "textarea", required: true },
  { name: "problemStatement", label: "Problem Statement", type: "textarea" },
  { name: "approach", label: "Approach", type: "textarea" },
  { name: "solution", label: "Solution", type: "textarea" },
  { name: "responsibilities", label: "Responsibilities (one per line)", type: "stringList" },
  { name: "results", label: "Outcomes / Results (one per line)", type: "stringList" },
  { name: "order", label: "Sort Order", type: "number" },
  { name: "isFeatured", label: "Featured Case Study", type: "boolean" },
  { name: "isPublished", label: "Published Publicly", type: "boolean" },
];

export default function AdminProjectsPage() {
  return (
    <AdminShell
      title="Projects & Case Studies"
      description="Showcase financial systems, audits, and advisory engagements."
    >
      <CrudManager<ProjectItem>
        service={projectService}
        itemLabel="Project"
        fields={FIELDS}
        titleField="title"
        subtitleField="organizationOrClient"
        badgeField="category"
        defaultValues={{ isFeatured: false, isPublished: true }}
      />
    </AdminShell>
  );
}
