"use client";

import { Download, Eye, FileText, GraduationCap, X } from "lucide-react";
import React, { useMemo, useState } from "react";
import { EmptyState, FadeUp, SectionHeading } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { EducationItem } from "@/types";

export function EducationClient({ items }: { items: EducationItem[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [previewItem, setPreviewItem] = useState<EducationItem | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? items
        : items.filter((i) => i.category === activeCategory),
    [items, activeCategory]
  );

  const withCertificates = items.filter(
    (i) => i.certificateImageUrl || i.certificatePdfUrl
  );

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Academic & Professional Credentials"
          title="Education & Certifications"
          description="Academic qualifications, accounting courses, workshops, and verified certifications."
        />

        {items.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-7 sm:mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#0B192C] text-white"
                    : "bg-white border border-[#E2E8F0] text-[#334155] hover:border-[#B8924A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            title="No Education Records Available"
            description="Verified degrees and certifications can be added from Admin → Education Management."
          />
        ) : (
          <div className="space-y-4 sm:space-y-6">
            {filtered.map((edu, idx) => (
              <FadeUp
                key={edu._id}
                delay={idx * 0.04}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 md:p-8 flex flex-col md:flex-row md:items-start justify-between gap-5 sm:gap-6 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-[#C9A45C] transition-all duration-300"
              >
                <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#0B192C] text-[#C9A45C] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-xs font-semibold">
                        {edu.category}
                      </span>
                      {(edu.startYear || edu.completionYear) && (
                        <span className="text-xs font-medium text-[#64748B]">
                          {[edu.startYear, edu.completionYear].filter(Boolean).join(" – ")}
                        </span>
                      )}
                    </div>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#0B192C]">
                      {edu.qualificationName}
                    </h3>
                    <p className="text-sm font-semibold text-[#334155]">
                      {edu.institutionName}
                      {edu.boardOrUniversity ? ` • ${edu.boardOrUniversity}` : ""}
                    </p>
                    {edu.fieldOfStudy && (
                      <p className="text-xs text-[#64748B]">Field: {edu.fieldOfStudy}</p>
                    )}
                    {edu.gradeOrResult && (
                      <p className="text-xs font-medium text-[#9F7A34]">
                        Grade / Result: {edu.gradeOrResult}
                      </p>
                    )}
                    {edu.description && (
                      <p className="text-sm text-[#475569] pt-2 leading-relaxed max-w-3xl">
                        {edu.description}
                      </p>
                    )}
                  </div>
                </div>

                {(edu.certificateImageUrl || edu.certificatePdfUrl) && (
                  <div className="flex flex-wrap gap-2 shrink-0">
                    {edu.certificateImageUrl && (
                      <button
                        type="button"
                        onClick={() => setPreviewItem(edu)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#0B192C] hover:border-[#B8924A] cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview Certificate</span>
                      </button>
                    )}
                    {edu.certificatePdfUrl && (
                      <a
                        href={resolveAssetUrl(edu.certificatePdfUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B192C] text-white text-xs font-semibold hover:bg-[#102542]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF</span>
                      </a>
                    )}
                  </div>
                )}
              </FadeUp>
            ))}
          </div>
        )}

        {/* Certification Gallery */}
        {withCertificates.length > 0 && (
          <div className="mt-16">
            <h2 className="font-editorial text-2xl font-bold text-[#0B192C] mb-6">
              Certification Gallery
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {withCertificates.map((cert) => (
                <div
                  key={`gal-${cert._id}`}
                  className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-xs"
                >
                  {cert.certificateImageUrl ? (
                    <img
                      src={resolveAssetUrl(cert.certificateImageUrl)}
                      alt={cert.qualificationName}
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() => setPreviewItem(cert)}
                    />
                  ) : (
                    <div className="w-full h-40 bg-[#F8FAFC] flex items-center justify-center text-[#B8924A]">
                      <FileText className="w-10 h-10" />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="font-editorial text-lg font-bold text-[#0B192C]">
                      {cert.qualificationName}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1">{cert.institutionName}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certificate Preview Modal */}
      {previewItem && previewItem.certificateImageUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-3">
              <h3 className="font-editorial text-base sm:text-lg font-bold text-[#0B192C] min-w-0 truncate">
                {previewItem.qualificationName}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="p-2 rounded-lg hover:bg-[#F8FAFC] shrink-0 cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-[#F8FAFC] max-h-[80vh] overflow-auto">
              <img
                src={resolveAssetUrl(previewItem.certificateImageUrl)}
                alt={previewItem.qualificationName}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
