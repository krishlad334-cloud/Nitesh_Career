"use client";

import { Award, Building2, FileText, Sparkles } from "lucide-react";
import React, { useMemo, useState } from "react";
import { EmptyState, FadeUp, SectionHeading } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { AchievementItem } from "@/types";

export function AchievementsClient({ items }: { items: AchievementItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((a) => a.category)))],
    [items]
  );

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? items
        : items.filter((a) => a.category === selectedCategory),
    [items, selectedCategory]
  );

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Milestones & Recognition"
          title="Achievements & Milestones"
          description="Significant professional accomplishments, recognitions, and major project milestones."
        />

        {items.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-7 sm:mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === cat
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
            title="No Achievements Listed Yet"
            description="Verified awards, recognitions, and milestones can be managed from Admin → Achievements."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((ach, idx) => (
              <FadeUp
                key={ach._id}
                delay={idx * 0.04}
                className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-[#C9A45C] transition-all duration-300"
              >
                <div>
                  {ach.imageUrl && (
                    <img
                      src={resolveAssetUrl(ach.imageUrl)}
                      alt={ach.title}
                      className="w-full h-48 object-cover border-b border-[#E2E8F0]"
                    />
                  )}
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-xs font-semibold">
                        {ach.category}
                      </span>
                      <span className="text-xs font-semibold text-[#64748B]">
                        {ach.dateOrYear}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5 mb-2">
                      <Award className="w-5 h-5 text-[#B8924A] shrink-0 mt-1" />
                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#0B192C] min-w-0">
                        {ach.title}
                      </h3>
                    </div>

                    {ach.relatedOrganization && (
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] mb-3">
                        <Building2 className="w-3.5 h-3.5" />
                        <span>{ach.relatedOrganization}</span>
                      </p>
                    )}

                    <p className="text-sm text-[#475569] leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between">
                  {ach.isFeatured ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9F7A34]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Featured Milestone
                    </span>
                  ) : (
                    <span className="text-xs text-[#64748B]">Milestone</span>
                  )}

                  {ach.documentUrl && (
                    <a
                      href={resolveAssetUrl(ach.documentUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] hover:text-[#B8924A]"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Document</span>
                    </a>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
