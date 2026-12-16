"use client";

import { ExternalLink, FileText, FolderKanban } from "lucide-react";
import React from "react";
import { EmptyState, FadeUp, SectionHeading } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { ProjectItem } from "@/types";

export function ProjectsClient({ projects }: { projects: ProjectItem[] }) {
  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Case Studies & Engagements"
          title="Projects & Case Studies"
          description="Selected financial systems, compliance cleanups, and operational initiatives presented with client confidentiality respected."
        />

        {projects.length === 0 ? (
          <EmptyState
            title="No Projects Published Yet"
            description="Case studies and projects can be managed from Admin → Projects & Case Studies."
          />
        ) : (
          <div className="space-y-6 sm:space-y-8">
            {projects.map((proj, idx) => (
              <FadeUp
                key={proj._id}
                delay={idx * 0.04}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-7 md:p-10 shadow-xs space-y-5 sm:space-y-6"
              >
                <div className="flex items-start justify-between gap-3 sm:gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-xs font-semibold">
                        {proj.category}
                      </span>
                      {proj.organizationOrClient && (
                        <span className="text-xs text-[#64748B]">
                          {proj.organizationOrClient}
                        </span>
                      )}
                    </div>
                    <h2 className="font-editorial text-xl sm:text-2xl md:text-3xl font-bold text-[#0B192C]">
                      {proj.title}
                    </h2>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#0B192C] text-[#C9A45C] flex items-center justify-center shrink-0">
                    <FolderKanban className="w-5 h-5" />
                  </div>
                </div>

                <p className="text-[#334155] leading-relaxed">{proj.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  {proj.problemStatement && (
                    <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5">
                      <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                        Problem Statement
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {proj.problemStatement}
                      </p>
                    </div>
                  )}
                  {proj.approach && (
                    <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5">
                      <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                        Approach
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {proj.approach}
                      </p>
                    </div>
                  )}
                  {proj.solution && (
                    <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5">
                      <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#9F7A34] mb-2">
                        Solution
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {proj.solution}
                      </p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {proj.responsibilities.length > 0 && (
                    <div>
                      <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#64748B] mb-2">
                        Responsibilities
                      </h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-[#475569]">
                        {proj.responsibilities.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {proj.results.length > 0 && (
                    <div>
                      <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-[#64748B] mb-2">
                        Outcomes & Results
                      </h4>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-[#475569]">
                        {proj.results.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {proj.documents.length > 0 && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {proj.documents.map((d, i) => {
                      const isExternal = /^https?:\/\//i.test(d.url);
                      return (
                        <a
                          key={i}
                          href={resolveAssetUrl(d.url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
                            isExternal
                              ? "bg-[#0B192C] text-white hover:bg-[#102542] shadow-xs"
                              : "border border-[#E2E8F0] text-[#0B192C] hover:border-[#B8924A]"
                          }`}
                        >
                          {isExternal ? (
                            <ExternalLink className="w-3.5 h-3.5 text-[#C9A45C]" />
                          ) : (
                            <FileText className="w-3.5 h-3.5 text-[#B8924A]" />
                          )}
                          <span>{d.label}</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </FadeUp>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
