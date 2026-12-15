"use client";

import React from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CrudManager, type FieldConfig } from "@/components/admin/CrudManager";
import { lifeLessonService } from "@/services";
import type { LifeLessonItem } from "@/types";

const LESSON_CATEGORIES = [
  "Life Experiences",
  "Career Challenges",
  "Business Ups and Downs",
  "Personal Growth",
  "Leadership Philosophy",
  "Advice for Young Professionals",
];

const FIELDS: FieldConfig[] = [
  { name: "title", label: "Story Title", type: "text", required: true },
  { name: "dateOrYear", label: "Date / Year", type: "text" },
  { name: "category", label: "Category", type: "text", required: true, placeholder: "e.g., Career Challenges, Personal Growth" },
  { name: "shortIntroduction", label: "Short Introduction", type: "textarea", required: true },
  { name: "fullStory", label: "Full Story", type: "textarea", required: true },
  { name: "importantLesson", label: "Important Lesson", type: "textarea", required: true },
  { name: "featuredQuote", label: "Featured Quote", type: "text" },
  { name: "imageUrl", label: "Related Photograph", type: "media", folder: "lessons", accept: "image/jpeg,image/png,image/webp" },
  { name: "order", label: "Sort Order", type: "number" },
  { name: "isPublished", label: "Published Publicly", type: "boolean" },
];

export default function AdminLifeLessonsPage() {
  return (
    <AdminShell
      title="Life Lessons & Philosophy"
      description="Publish authentic stories, lessons from mistakes, and personal philosophy."
    >
      <CrudManager<LifeLessonItem>
        service={lifeLessonService}
        itemLabel="Life Lesson"
        fields={FIELDS}
        titleField="title"
        subtitleField="dateOrYear"
        badgeField="category"
        filterOptions={LESSON_CATEGORIES}
      />
    </AdminShell>
  );
}
