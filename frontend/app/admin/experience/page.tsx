"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CrudManager, type FieldConfig } from "@/components/admin/CrudManager";
import { experienceService } from "@/services";
import type { ExperienceItem } from "@/types";

const FIELDS: FieldConfig[] = [
  { name: "companyName", label: "Company Name", type: "text", required: true },
  { name: "companyLogoUrl", label: "Company Logo", type: "media", folder: "logos", accept: "image/jpeg,image/png,image/webp" },
  { name: "designation", label: "Designation", type: "text", required: true },
  { name: "employmentType", label: "Employment Type", type: "text", placeholder: "Full-Time / Advisory / Contract" },
  { name: "workLocation", label: "Work Location", type: "text" },
  { name: "startDate", label: "Start Date", type: "text", required: true },
  { name: "endDate", label: "End Date", type: "text" },
  { name: "isCurrent", label: "Currently Working Here", type: "boolean" },
  { name: "companyDescription", label: "Company / Role Overview", type: "textarea" },
  { name: "responsibilities", label: "Job Responsibilities (one per line)", type: "stringList" },
  { name: "skillsUsed", label: "Skills Used (one per line)", type: "stringList" },
  { name: "majorContributions", label: "Major Contributions (one per line)", type: "stringList" },
  { name: "projectsHandled", label: "Projects Handled (one per line)", type: "stringList" },
  { name: "achievements", label: "Achievements (one per line)", type: "stringList" },
  { name: "order", label: "Sort Order", type: "number" },
  { name: "isPublished", label: "Published Publicly", type: "boolean" },
];

export default function AdminExperiencePage() {
  return (
    <AdminShell
      title="Professional Experience"
      description="Manage detailed employment history, roles, and contributions."
    >
      <CrudManager<ExperienceItem>
        service={experienceService}
        itemLabel="Experience"
        fields={FIELDS}
        titleField="designation"
        subtitleField="companyName"
        badgeField="employmentType"
        defaultValues={{ isCurrent: false, isPublished: true, employmentType: "Full-Time" }}
      />
    </AdminShell>
  );
}
