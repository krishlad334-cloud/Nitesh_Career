"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CrudManager, type FieldConfig } from "@/components/admin/CrudManager";
import { testimonialService } from "@/services";
import type { TestimonialItem } from "@/types";

const FIELDS: FieldConfig[] = [
  { name: "personName", label: "Person Name", type: "text", required: true },
  { name: "designation", label: "Designation", type: "text", required: true },
  { name: "companyName", label: "Company Name", type: "text" },
  { name: "content", label: "Testimonial Content", type: "textarea", required: true },
  { name: "photoUrl", label: "Profile Photograph", type: "media", folder: "testimonials", accept: "image/jpeg,image/png,image/webp" },
  { name: "linkedInUrl", label: "LinkedIn Profile URL (optional)", type: "text" },
  { name: "date", label: "Date / Year", type: "text" },
  { name: "order", label: "Sort Order", type: "number" },
  { name: "isFeatured", label: "Featured Testimonial", type: "boolean" },
  { name: "isApproved", label: "Approved (Visible Publicly)", type: "boolean" },
];

export default function AdminTestimonialsPage() {
  return (
    <AdminShell
      title="Testimonials Management"
      description="Approve, feature, edit, or hide client and colleague testimonials."
    >
      <CrudManager<TestimonialItem>
        service={testimonialService}
        itemLabel="Testimonial"
        fields={FIELDS}
        titleField="personName"
        subtitleField="companyName"
        badgeField="designation"
        visibilityField="isApproved"
        visibilityLabel="Approved"
        defaultValues={{ isFeatured: false, isApproved: true }}
      />
    </AdminShell>
  );
}
