"use client";

import { CheckCircle2, Layers } from "lucide-react";
import { motion } from "framer-motion";
import React, { useMemo, useState } from "react";
import { EmptyState, HoverCard, SectionHeading } from "@/components/shared/MotionPrimitives";
import type { SkillItem } from "@/types";

export function ExpertiseClient({ skills }: { skills: SkillItem[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(skills.map((s) => s.category)))],
    [skills]
  );

  const grouped = useMemo(() => {
    const visibleSkills =
      activeCategory === "All"
        ? skills
        : skills.filter((s) => s.category === activeCategory);

    const map = new Map<string, SkillItem[]>();
    for (const s of visibleSkills) {
      const list = map.get(s.category) || [];
      list.push(s);
      map.set(s.category, list);
    }
    return Array.from(map.entries());
  }, [skills, activeCategory]);

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Capabilities & Tools"
          title="Skills & Professional Expertise"
          description="Core accounting, taxation, business finance, and software proficiencies applied across real-world engagements."
        />

        {skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-7 sm:mb-10">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "bg-white border border-[#E2E8F0] text-[#334155] hover:border-[#B8924A]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="expertise-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#0B192C] -z-10"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        )}

        {grouped.length === 0 ? (
          <EmptyState
            title="No Skills Configured Yet"
            description="Skills and expertise categories can be managed from Admin → Skills and Expertise."
          />
        ) : (
          <div className="space-y-12">
            {grouped.map(([categoryName, categorySkills]) => (
              <div key={categoryName}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-[#0B192C] text-[#C9A45C] flex items-center justify-center shrink-0">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0B192C]">
                    {categoryName}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {categorySkills.map((skill, idx) => (
                    <HoverCard
                      key={skill._id}
                      delay={idx * 0.04}
                      className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-xs hover:border-[#C9A45C] transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#0B192C] min-w-0">
                          {skill.name}
                        </h3>
                        <CheckCircle2 className="w-4 h-4 text-[#B8924A] shrink-0 mt-1" />
                      </div>
                      {(skill.experienceDuration || skill.proficiencyLevel) && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {skill.experienceDuration && (
                            <span className="text-xs px-2 py-0.5 rounded bg-[#F6EFE0] text-[#9F7A34] font-medium">
                              {skill.experienceDuration}
                            </span>
                          )}
                          {skill.proficiencyLevel && (
                            <span className="text-xs px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569]">
                              {skill.proficiencyLevel}
                            </span>
                          )}
                        </div>
                      )}
                      {skill.description && (
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {skill.description}
                        </p>
                      )}
                      {skill.relatedProjects.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
                          <p className="text-[11px] font-manrope uppercase tracking-[0.12em] text-[#64748B] mb-1.5">
                            Related Areas
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {skill.relatedProjects.map((proj, i) => (
                              <span
                                key={i}
                                className="text-xs px-2 py-0.5 rounded bg-[#F8FAFC] text-[#334155]"
                              >
                                {proj}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </HoverCard>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
