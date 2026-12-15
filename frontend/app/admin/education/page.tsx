"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CrudManager, type FieldConfig } from "@/components/admin/CrudManager";
import { educationService } from "@/services";
import type { EducationItem } from "@/types";

const EDUCATION_CATEGORIES = [
  "School Education",
  "Higher Secondary Education",
  "Graduation",
  "Post Graduation",
  "Chartered Accountancy Qualification",
  "Professional Accounting Courses",
  "Other Certifications",
  "Workshops and Training",
];

const FIELDS: FieldConfig[] = [
  { name: "qualificationName", label: "Qualification Name", type: "text", required: true },
  { name: "category", label: "Category", type: "select", options: EDUCATION_CATEGORIES, required: true },
  { name: "institutionName", label: "Institution Name", type: "text", required: true },
  { name: "boardOrUniversity", label: "Board / University", type: "text" },
  { name: "fieldOfStudy", label: "Field of Study", type: "text" },
  { name: "startYear", label: "Start Year", type: "text" },
  { name: "completionYear", label: "Completion Year", type: "text" },
  { name: "gradeOrResult", label: "Grade / Result (optional)", type: "text" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "certificateImageUrl", label: "Certificate Photograph", type: "media", folder: "certificates", accept: "image/jpeg,image/png,image/webp" },
  { name: "certificatePdfUrl", label: "Certificate PDF", type: "media", folder: "certificates", accept: "application/pdf" },
  { name: "order", label: "Sort Order", type: "number" },
  { name: "isPublished", label: "Published Publicly", type: "boolean" },
];

export default function AdminEducationPage() {
  return (
    <AdminShell
      title="Education & Certifications"
      description="Manage verified degrees, courses, and certificates."
    >
      <CrudManager<EducationItem>
        service={educationService}
        itemLabel="Education Record"
        fields={FIELDS}
        titleField="qualificationName"
        subtitleField="institutionName"
        badgeField="category"
        filterOptions={EDUCATION_CATEGORIES}
      />
    </AdminShell>
  );
}
