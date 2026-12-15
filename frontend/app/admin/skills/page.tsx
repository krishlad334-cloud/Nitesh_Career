"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CrudManager, type FieldConfig } from "@/components/admin/CrudManager";
import { skillService } from "@/services";
import type { SkillItem } from "@/types";

const SKILL_CATEGORIES = [
  "Accounting",
  "Taxation",
  "Finance & Business",
  "Software",
];

const FIELDS: FieldConfig[] = [
  { name: "name", label: "Skill Name", type: "text", required: true },
  { name: "category", label: "Category (or enter custom)", type: "text", required: true, placeholder: "Accounting, Taxation, Finance & Business, Software" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "experienceDuration", label: "Experience Duration (optional)", type: "text", placeholder: "e.g., 10+ Years" },
  { name: "proficiencyLevel", label: "Proficiency Level (optional)", type: "text", placeholder: "e.g., Advanced" },
  { name: "relatedProjects", label: "Related Projects / Context (one per line)", type: "stringList" },
  { name: "order", label: "Sort Order", type: "number" },
  { name: "isVisible", label: "Visible Publicly", type: "boolean" },
];

export default function AdminSkillsPage() {
  return (
    <AdminShell
      title="Skills & Expertise"
      description="Organize accounting, taxation, finance, and software capabilities."
    >
      <CrudManager<SkillItem>
        service={skillService}
        itemLabel="Skill"
        fields={FIELDS}
        titleField="name"
        subtitleField="experienceDuration"
        badgeField="category"
        visibilityField="isVisible"
        visibilityLabel="Visible"
        filterOptions={SKILL_CATEGORIES}
      />
    </AdminShell>
  );
}
