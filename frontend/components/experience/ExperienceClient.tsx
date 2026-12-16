"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Calendar, ChevronDown, ChevronUp, MapPin } from "lucide-react";
import React, { useState } from "react";
import { EmptyState, SectionHeading } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { ExperienceItem } from "@/types";

export function ExperienceClient({ items }: { items: ExperienceItem[] }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const first = items[0]?._id;
    return first ? { [first]: true } : {};
  });

  const toggle = (id: string) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Employment History"
          title="Professional Experience"
          description="Detailed record of roles, organizational responsibilities, core contributions, and financial projects handled."
        />

        {items.length === 0 ? (
          <EmptyState
            title="No Experience Records Added"
            description="Employment history records can be created and published in Admin → Professional Experience."
          />
        ) : (
          <div className="space-y-4 sm:space-y-6">
            {items.map((exp, idx) => {
              const isOpen = Boolean(expanded[exp._id]);
              return (
                <motion.article
                  key={exp._id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 md:p-8 shadow-xs hover:shadow-md hover:border-[#C9A45C]/80 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                      {exp.companyLogoUrl ? (
                        <img
                          src={resolveAssetUrl(exp.companyLogoUrl)}
                          alt={exp.companyName}
                          className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl object-contain border border-[#E2E8F0] bg-white p-1.5 shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-[#0B192C] text-[#C9A45C] flex items-center justify-center shrink-0">
                          <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-xs font-semibold">
                            {exp.employmentType || "Full-Time"}
                          </span>
                          {exp.isCurrent && (
                            <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold">
                              Current Role
                            </span>
                          )}
                        </div>
                        <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#0B192C]">
                          {exp.designation}
                        </h3>
                        <p className="text-base font-semibold text-[#334155]">
                          {exp.companyName}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B] mt-1.5">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {exp.startDate} – {exp.isCurrent ? "Present" : exp.endDate || ""}
                          </span>
                          {exp.workLocation && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {exp.workLocation}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggle(exp._id)}
                      className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#0B192C] hover:bg-[#F8FAFC] cursor-pointer md:self-start shrink-0"
                    >
                      <span>{isOpen ? "Hide Details" : "View Responsibilities"}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {exp.companyDescription && (
                    <p className="mt-4 text-sm text-[#475569] leading-relaxed">
                      {exp.companyDescription}
                    </p>
                  )}

                  {exp.skillsUsed.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.skillsUsed.map((skill, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#334155]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-2 gap-6">
                          {exp.responsibilities.length > 0 && (
                            <div>
                              <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                                Job Responsibilities
                              </h4>
                              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#475569]">
                                {exp.responsibilities.map((r, i) => (
                                  <li key={i}>{r}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {exp.majorContributions.length > 0 && (
                            <div>
                              <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                                Major Contributions
                              </h4>
                              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#475569]">
                                {exp.majorContributions.map((c, i) => (
                                  <li key={i}>{c}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {exp.projectsHandled.length > 0 && (
                            <div>
                              <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                                Key Projects Handled
                              </h4>
                              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#475569]">
                                {exp.projectsHandled.map((p, i) => (
                                  <li key={i}>{p}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {exp.achievements.length > 0 && (
                            <div>
                              <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                                Professional Achievements
                              </h4>
                              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#475569]">
                                {exp.achievements.map((a, i) => (
                                  <li key={i}>{a}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
