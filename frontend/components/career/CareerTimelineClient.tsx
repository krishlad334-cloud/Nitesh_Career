"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  MapPin,
  Sparkles,
} from "lucide-react";
import React, { useMemo, useState } from "react";
import { EmptyState, SectionHeading } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { CareerTimelineItem } from "@/types";

export function CareerTimelineClient({ entries }: { entries: CareerTimelineItem[] }) {
  const [selectedStage, setSelectedStage] = useState<string>("All");
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const first = entries[0]?._id;
    return first ? { [first]: true } : {};
  });

  const stages = useMemo(
    () => ["All", ...Array.from(new Set(entries.map((e) => e.careerStage)))],
    [entries]
  );
  const years = useMemo(
    () => ["All", ...Array.from(new Set(entries.map((e) => e.year)))],
    [entries]
  );

  const filtered = useMemo(() => {
    return entries.filter((item) => {
      const stageMatch = selectedStage === "All" || item.careerStage === selectedStage;
      const yearMatch = selectedYear === "All" || item.year === selectedYear;
      return stageMatch && yearMatch;
    });
  }, [entries, selectedStage, selectedYear]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="13+ Year Story"
          title="Career Journey & Turning Points"
          description="A chronological chronicle of beginnings, learnings, business experiences, and milestones across more than a decade in accounting and finance."
        />

        {/* Year & Stage Navigation Controls */}
        {entries.length > 0 && (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 sm:p-5 mb-8 sm:mb-10 space-y-4">
            <div>
              <p className="text-xs font-manrope font-semibold uppercase tracking-[0.15em] text-[#64748B] mb-2">
                Jump by Year
              </p>
              <div className="flex flex-wrap gap-2">
                {years.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      selectedYear === yr
                        ? "bg-[#0B192C] text-white"
                        : "bg-[#F8FAFC] text-[#334155] border border-[#E2E8F0] hover:border-[#B8924A]"
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-manrope font-semibold uppercase tracking-[0.15em] text-[#64748B] mb-2">
                Filter by Career Stage
              </p>
              <div className="flex flex-wrap gap-2">
                {stages.map((stage) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setSelectedStage(stage)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                      selectedStage === stage
                        ? "bg-[#B8924A] text-white"
                        : "bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] hover:border-[#B8924A]"
                    }`}
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            title="No Career Timeline Entries Found"
            description="No milestones match the selected filter, or timeline entries have not been added yet."
          />
        ) : (
          <div className="relative pl-5 sm:pl-6 md:pl-10 border-l-2 border-[#E2E8F0] space-y-6 sm:space-y-8">
            {filtered.map((entry, idx) => {
              const isExpanded = Boolean(expandedIds[entry._id]);
              return (
                <motion.div
                  key={entry._id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[29px] sm:-left-[33px] md:-left-[49px] top-6 w-4 h-4 rounded-full border-2 border-white shadow-xs ${
                      entry.isMilestone ? "bg-[#B8924A] ring-4 ring-[#F6EFE0]" : "bg-[#0B192C]"
                    }`}
                  />

                  <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 sm:p-6 md:p-8 shadow-xs hover:shadow-md hover:border-[#C9A45C]/80 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start justify-between gap-3 sm:gap-4">
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-1 rounded-md bg-[#0B192C] text-white text-xs font-semibold">
                            {entry.year}
                          </span>
                          <span className="px-2.5 py-1 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-xs font-semibold">
                            {entry.careerStage}
                          </span>
                          {entry.isMilestone && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
                              <Sparkles className="w-3 h-3" />
                              Milestone
                            </span>
                          )}
                        </div>
                        <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#0B192C] pt-1">
                          {entry.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#64748B]">
                          {(entry.designation || entry.organization) && (
                            <span className="font-medium text-[#334155]">
                              {[entry.designation, entry.organization].filter(Boolean).join(" • ")}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {entry.startDate}
                            {entry.endDate ? ` – ${entry.endDate}` : ""}
                          </span>
                          {entry.location && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {entry.location}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpand(entry._id)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#0B192C] hover:bg-[#F8FAFC] transition cursor-pointer shrink-0"
                      >
                        <span>{isExpanded ? "Collapse" : "Read Details"}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <p className="mt-4 text-[#334155] leading-relaxed whitespace-pre-line">
                      {entry.description}
                    </p>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 pt-6 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-2 gap-6">
                            {entry.responsibilities.length > 0 && (
                              <div>
                                <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                                  Key Responsibilities
                                </h4>
                                <ul className="list-disc pl-5 space-y-1 text-sm text-[#475569]">
                                  {entry.responsibilities.map((r, i) => (
                                    <li key={i}>{r}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {entry.majorLearnings.length > 0 && (
                              <div>
                                <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                                  Major Learnings
                                </h4>
                                <ul className="list-disc pl-5 space-y-1 text-sm text-[#475569]">
                                  {entry.majorLearnings.map((l, i) => (
                                    <li key={i}>{l}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {entry.importantDecisions.length > 0 && (
                              <div>
                                <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                                  Important Decisions
                                </h4>
                                <ul className="list-disc pl-5 space-y-1 text-sm text-[#475569]">
                                  {entry.importantDecisions.map((d, i) => (
                                    <li key={i}>{d}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {entry.achievements.length > 0 && (
                              <div>
                                <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                                  Achievements
                                </h4>
                                <ul className="list-disc pl-5 space-y-1 text-sm text-[#475569]">
                                  {entry.achievements.map((a, i) => (
                                    <li key={i}>{a}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          {entry.images.length > 0 && (
                            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                              {entry.images.map((img, i) => (
                                <img
                                  key={i}
                                  src={resolveAssetUrl(img)}
                                  alt={`${entry.title} visual ${i + 1}`}
                                  className="w-full h-44 object-cover rounded-xl border border-[#E2E8F0]"
                                />
                              ))}
                            </div>
                          )}

                          {entry.documents.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-3">
                              {entry.documents.map((doc, i) => {
                                const isExternal = /^https?:\/\//i.test(doc.url);
                                return (
                                  <a
                                    key={i}
                                    href={resolveAssetUrl(doc.url)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
                                      isExternal
                                        ? "bg-[#0B192C] text-white hover:bg-[#102542] shadow-xs"
                                        : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#0B192C] hover:border-[#B8924A]"
                                    }`}
                                  >
                                    {isExternal ? (
                                      <ExternalLink className="w-3.5 h-3.5 text-[#C9A45C]" />
                                    ) : (
                                      <FileText className="w-3.5 h-3.5 text-[#B8924A]" />
                                    )}
                                    <span>{doc.label}</span>
                                  </a>
                                );
                              })}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
