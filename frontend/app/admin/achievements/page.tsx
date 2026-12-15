"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CrudManager, type FieldConfig } from "@/components/admin/CrudManager";
import { achievementService } from "@/services";
import type { AchievementItem } from "@/types";

const CATEGORIES = [
  "Career Achievements",
  "Business Achievements",
  "Professional Awards",
  "Important Projects",
  "Recognition",
  "Major Contributions",
  "Certifications",
  "Important Milestones",
];

const FIELDS: FieldConfig[] = [
  { name: "title", label: "Achievement Title", type: "text", required: true },
  { name: "category", label: "Category", type: "select", options: CATEGORIES, required: true },
  { name: "dateOrYear", label: "Date or Year", type: "text", required: true },
  { name: "relatedOrganization", label: "Related Organization (optional)", type: "text" },
  { name: "description", label: "Description", type: "textarea", required: true },
  { name: "imageUrl", label: "Associated Photograph", type: "media", folder: "achievements", accept: "image/jpeg,image/png,image/webp" },
  { name: "documentUrl", label: "Certificate / Document PDF", type: "media", folder: "achievements", accept: "application/pdf" },
  { name: "order", label: "Sort Order", type: "number" },
  { name: "isFeatured", label: "Featured on Homepage", type: "boolean" },
  { name: "isPublished", label: "Published Publicly", type: "boolean" },
];

export default function AdminAchievementsPage() {
  return (
    <AdminShell
      title="Achievements & Milestones"
      description="Manage verified accomplishments, awards, and milestones."
    >
      <CrudManager<AchievementItem>
        service={achievementService}
        itemLabel="Achievement"
        fields={FIELDS}
        titleField="title"
        subtitleField="dateOrYear"
        badgeField="category"
        filterOptions={CATEGORIES}
        defaultValues={{ isFeatured: false, isPublished: true }}
      />
    </AdminShell>
  );
}
