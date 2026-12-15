"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CrudManager, type FieldConfig } from "@/components/admin/CrudManager";
import { careerService } from "@/services";
import type { CareerTimelineItem } from "@/types";

const CAREER_STAGES = [
  "Career Beginning",
  "First Professional Opportunity",
  "Learning and Development",
  "Career Growth",
  "Professional Transitions",
  "Business Experiences",
  "Important Turning Points",
  "Major Achievements",
  "Current Professional Stage",
];

const FIELDS: FieldConfig[] = [
  { name: "title", label: "Milestone / Entry Title", type: "text", required: true },
  { name: "year", label: "Display Year", type: "text", required: true, placeholder: "e.g., 2018 or 2021-Present" },
  { name: "startDate", label: "Start Date", type: "text", required: true },
  { name: "endDate", label: "End Date", type: "text" },
  { name: "organization", label: "Company / Organization", type: "text" },
  { name: "designation", label: "Designation", type: "text" },
  { name: "location", label: "Location", type: "text" },
  { name: "careerStage", label: "Career Stage", type: "select", options: CAREER_STAGES, required: true },
  { name: "description", label: "Story & Description", type: "textarea", required: true },
  { name: "responsibilities", label: "Responsibilities (one per line)", type: "stringList" },
  { name: "majorLearnings", label: "Major Learnings (one per line)", type: "stringList" },
  { name: "importantDecisions", label: "Important Decisions (one per line)", type: "stringList" },
  { name: "achievements", label: "Achievements (one per line)", type: "stringList" },
  { name: "order", label: "Sort Order", type: "number" },
  { name: "isMilestone", label: "Highlight as Milestone", type: "boolean" },
  { name: "isPublished", label: "Published Publicly", type: "boolean" },
];

export default function AdminCareerPage() {
  return (
    <AdminShell
      title="Career Journey Management"
      description="Add, edit, reorder, and publish your 13+ year timeline entries."
    >
      <CrudManager<CareerTimelineItem>
        service={careerService}
        itemLabel="Career Entry"
        fields={FIELDS}
        titleField="title"
        subtitleField="year"
        badgeField="careerStage"
        filterOptions={CAREER_STAGES}
        filterKey="careerStage"
      />
    </AdminShell>
  );
}
