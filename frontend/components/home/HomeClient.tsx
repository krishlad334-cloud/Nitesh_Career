"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  GraduationCap,
  Laptop,
  Layers,
  Quote,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { FadeUp, HoverCard, SectionHeading } from "@/components/shared/MotionPrimitives";
import { ResumeDownloadButton } from "@/components/shared/ResumeDownloadButton";
import { resolveAssetUrl } from "@/lib/api";
import type {
  AboutContent,
  AchievementItem,
  BlogPost,
  CareerTimelineItem,
  EducationItem,
  ExperienceItem,
  HomePageContent,
  Profile,
  ResumeData,
  SkillItem,
  TestimonialItem,
} from "@/types";
import { formatDate } from "@/utils/format";

interface HomeClientProps {
  profile: Profile | null;
  home: HomePageContent | null;
  about: AboutContent | null;
  skills: SkillItem[];
  career: CareerTimelineItem[];
  educations: EducationItem[];
  achievements: AchievementItem[];
  experiences: ExperienceItem[];
  blogs: BlogPost[];
  testimonials: TestimonialItem[];
  resume: ResumeData | null;
}

export function HomeClient({
  profile,
  home,
  about,
  skills,
  career,
  educations,
  achievements,
  experiences,
  blogs,
  testimonials,
  resume,
}: HomeClientProps) {
  const fullName = profile?.fullName || "Nitesh Malviya";
  const designation = profile?.designation || "Founder of TimePe Accounting Services";
  const experienceYears = profile?.experienceYears || "13+ Years";
  const photoUrl = profile?.profilePhotoUrl
    ? resolveAssetUrl(profile.profilePhotoUrl)
    : "/images/nitesh-malviya.png";

  const heroHeadline =
    home?.heroHeadline ||
    "Experience Builds Knowledge. Knowledge Builds Better Decisions.";
  const heroSubheadline =
    home?.heroSubheadline ||
    profile?.shortIntroduction ||
    "Founder of TimePe Accounting Services & TimePe Accounting Software with 13+ years of experience in financial knowledge, business understanding, and continuous learning.";

  const featuredAchievements =
    achievements.filter((a) => a.isFeatured).length > 0
      ? achievements.filter((a) => a.isFeatured).slice(0, 3)
      : achievements.slice(0, 3);

  const featuredTestimonials =
    testimonials.filter((t) => t.isFeatured).length > 0
      ? testimonials.filter((t) => t.isFeatured).slice(0, 3)
      : testimonials.slice(0, 3);

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#0B192C] text-white overflow-hidden">
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.65, 1, 0.65], scale: [1, 1.06, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-24 w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.18),transparent_65%)] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#C9A45C_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
        />
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-5 sm:space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
              >
                {/* Mobile View: Single-Line Running Pill Ticker */}
                <div className="md:hidden relative flex items-center w-full max-w-full rounded-full bg-[#102542]/90 border border-[#C9A45C]/30 px-3 py-1.5 overflow-hidden text-[10px] font-manrope uppercase tracking-[0.12em] text-[#C9A45C]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C] animate-pulse shrink-0 mr-2 relative z-10" />
                  <div className="relative flex-1 min-w-0 overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-3 z-10 bg-gradient-to-r from-[#102542] to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 w-5 z-10 bg-gradient-to-l from-[#102542] to-transparent"
                    />
                    <div className="animate-marquee-pill">
                      {[0, 1].map((dupIndex) => (
                        <div
                          key={dupIndex}
                          aria-hidden={dupIndex === 1}
                          className="inline-flex items-center gap-2.5 pr-4 whitespace-nowrap shrink-0"
                        >
                          <span>{experienceYears} Experience</span>
                          <span className="w-1 h-1 rounded-full bg-[#C9A45C]/60 shrink-0" />
                          <span>{designation}</span>
                          <span className="w-1 h-1 rounded-full bg-[#C9A45C]/60 shrink-0" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Desktop / Tablet View: Crisp Full Pill */}
                <div className="hidden md:inline-flex items-center gap-x-2.5 px-3.5 py-1.5 rounded-full bg-[#102542]/90 border border-[#C9A45C]/30 text-xs font-manrope uppercase tracking-[0.16em] text-[#C9A45C]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C] animate-pulse shrink-0" />
                  <span>{experienceYears} Experience</span>
                  <span className="w-1 h-1 rounded-full bg-[#C9A45C]/60" />
                  <span>{designation}</span>
                </div>
              </motion.div>

              <div className="space-y-2.5 sm:space-y-3">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.14 }}
                  className="text-xs sm:text-sm font-manrope font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-slate-300"
                >
                  {fullName}
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="font-editorial text-[clamp(1.65rem,6.5vw,3.4rem)] font-bold leading-[1.15] sm:leading-[1.12] tracking-tight text-white"
                >
                  {heroHeadline}
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.28 }}
                className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
              >
                {heroSubheadline}
              </motion.p>

              {profile?.tagline && profile.tagline !== heroHeadline && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.34 }}
                  className="text-xs sm:text-sm italic text-[#C9A45C] font-editorial"
                >
                  “{profile.tagline}”
                </motion.p>
              )}

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.36 }}
                className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2"
              >
                <Link
                  href="/career"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#B8924A] text-white text-sm font-semibold hover:bg-[#9F7A34] hover:-translate-y-0.5 transition-all shadow-md hover:shadow-lg"
                >
                  <span>{home?.heroPrimaryCtaLabel || "Explore My Journey"}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <ResumeDownloadButton
                  label={home?.heroResumeCtaLabel || "Download Resume"}
                  resume={resume}
                  variant="outline"
                  className="w-full sm:w-auto !bg-transparent !text-white !border-white/25 hover:!border-[#C9A45C] hover:!text-[#C9A45C] !rounded-xl hover:-translate-y-0.5 transition-all"
                />

                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#102542] border border-[#1B365D] text-sm font-medium text-slate-200 hover:border-[#C9A45C] hover:text-white hover:-translate-y-0.5 transition-all"
                >
                  <span>{home?.heroSecondaryCtaLabel || "Contact Me"}</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative max-w-sm sm:max-w-lg mx-auto group">
                <div className="absolute -inset-2 sm:-inset-3 rounded-3xl border border-[#C9A45C]/25 -rotate-2 group-hover:rotate-0 transition-transform duration-500 pointer-events-none" />
                <div className="relative rounded-2xl overflow-hidden bg-[#102542] border border-[#1B365D] shadow-2xl">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={`${fullName} — ${designation}`}
                      className="w-full aspect-[4/4] sm:aspect-[4/4.5] object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full aspect-[4/4.3] flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#102542] to-[#081221]">
                      <div className="w-28 h-28 rounded-full border-2 border-[#C9A45C]/50 bg-[#0B192C] flex items-center justify-center font-editorial text-4xl font-bold text-[#C9A45C] mb-5">
                        {fullName
                          .split(" ")
                          .map((p) => p[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <p className="font-editorial text-2xl font-bold text-white">
                        {fullName}
                      </p>
                      <p className="text-xs font-manrope uppercase tracking-[0.2em] text-[#C9A45C] mt-1">
                        {designation}
                      </p>
                      <p className="text-xs text-slate-400 mt-4 max-w-xs">
                        Upload a professional profile portrait anytime from Admin → Profile Management.
                      </p>
                    </div>
                  )}
                  <div className="p-4 sm:p-5 bg-[#081221]/95 border-t border-[#1B365D] flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{fullName}</p>
                      <a
                        href="https://timepeservice.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[#C9A45C] hover:text-white transition truncate max-w-full"
                      >
                        <span className="truncate">Founder of TimePe Accounting Services</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#C9A45C]/15 border border-[#C9A45C]/40 text-xs font-medium text-[#C9A45C] whitespace-nowrap shrink-0">
                      {experienceYears}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CORE SPECIALIZATIONS STRIP */}
      {(() => {
        const coreSpecializations = [
          "Financial Accounting",
          "GST & Compliance",
          "Income Tax & TDS",
          "MIS & Budgeting",
          "Tally & ERP Systems",
          "Statutory Audit Readiness",
        ];

        return (
          <section className="bg-[#081221] border-t border-white/10 text-slate-200 py-3.5 sm:py-4 overflow-hidden">
            {/* Mobile View: Automatic One-by-One Running Ticker */}
            <div className="md:hidden relative w-full overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-7 z-10 bg-gradient-to-r from-[#081221] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-7 z-10 bg-gradient-to-l from-[#081221] to-transparent"
              />
              <div className="animate-marquee-mobile text-[11px] font-manrope uppercase tracking-[0.14em]">
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    aria-hidden={dupIndex === 1}
                    className="flex items-center gap-7 pr-7 shrink-0"
                  >
                    {coreSpecializations.map((item) => (
                      <span
                        key={`${dupIndex}-${item}`}
                        className="inline-flex items-center gap-2 text-slate-300 whitespace-nowrap shrink-0"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C] shrink-0" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop / Tablet View: Clean Full Strip */}
            <div className="hidden md:block w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
              <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-2 text-xs font-manrope uppercase tracking-[0.16em]">
                {coreSpecializations.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A45C] shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* 2. PROFESSIONAL INTRODUCTION & 4. VERIFIED EXPERIENCE STATISTICS */}
      <section className="py-12 md:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-10 items-start">
            <FadeUp className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 rounded-full bg-[#B8924A]" aria-hidden="true" />
                <p className="font-manrope text-xs font-semibold uppercase tracking-[0.22em] text-[#B8924A]">
                  Professional Introduction
                </p>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] leading-tight">
                {home?.introSectionTitle ||
                  "Thirteen Years of Grounded Financial Perspective"}
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-[#475569] leading-relaxed">
                {profile?.shortIntroduction || home?.introSectionDescription}
              </p>

              {/* Editable Professional Introduction Tags */}
              {(() => {
                const introTags =
                  profile?.introTags && profile.introTags.length > 0
                    ? profile.introTags
                    : [
                        "Years of Experience",
                        "Founder of Accounting",
                        "Clarity and Ethics",
                        "GST & Tax Compliance",
                      ];
                return (
                  <div className="pt-2 flex flex-wrap gap-2">
                    {introTags.map((tag, idx) => (
                      <span
                        key={`${tag}-${idx}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F6EFE0] border border-[#E6D6B3] text-xs font-semibold text-[#0B192C] shadow-2xs"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B8924A] shrink-0" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                );
              })()}
            </FadeUp>

            {home?.showExperienceStats !== false &&
              profile?.verifiedStats &&
              profile.verifiedStats.length > 0 && (
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-4">
                  {profile.verifiedStats.map((stat, idx) => (
                    <HoverCard
                      key={`${stat.label}-${idx}`}
                      delay={idx * 0.07}
                      className="rounded-xl border border-[#E2E8F0] border-l-4 border-l-[#B8924A] bg-[#F8FAFC] p-4 sm:p-5 flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="font-manrope text-xs uppercase tracking-[0.15em] text-[#64748B]">
                          {stat.label}
                        </p>
                        <p className="font-editorial text-2xl font-bold text-[#0B192C] mt-1">
                          {stat.value}
                        </p>
                        {stat.helperText && (
                          <p className="text-xs text-[#64748B] mt-1">
                            {stat.helperText}
                          </p>
                        )}
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-[#B8924A] shrink-0 mt-1" />
                    </HoverCard>
                  ))}
                </div>
              )}
          </div>
        </div>
      </section>

      {/* 3. ABOUT ME PREVIEW */}
      <section className="py-12 md:py-20 bg-[#F8FAFC]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <FadeUp className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-8 md:p-12 shadow-xs hover:shadow-md transition-shadow duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-8 space-y-3.5 sm:space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 rounded-full bg-[#B8924A]" aria-hidden="true" />
                <p className="font-manrope text-xs font-semibold uppercase tracking-[0.22em] text-[#B8924A]">
                  About Me
                </p>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B192C]">
                {home?.aboutPreviewTitle || about?.headline || "The Person Behind the Practice"}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {home?.aboutPreviewSummary ||
                  about?.professionalIntroduction ||
                  profile?.shortIntroduction}
              </p>
              {about?.workPhilosophy && (
                <p className="text-sm text-[#334155] border-l-2 border-[#B8924A] pl-4 italic">
                  {about.workPhilosophy}
                </p>
              )}
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/about"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B192C] text-white text-sm font-medium hover:bg-[#102542] hover:-translate-y-0.5 transition-all shadow-xs hover:shadow-md"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 5. SKILLS AND EXPERTISE PREVIEW */}
      <section className="py-12 md:py-20 bg-white border-y border-[#E2E8F0]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 md:mb-10">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Accounting, Taxation & Financial Expertise"
              description="Practical competencies developed across years of day-to-day financial stewardship."
            />
            <Link
              href="/expertise"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition md:mb-10 shrink-0"
            >
              <span>View All Expertise</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.slice(0, 6).map((skill, idx) => (
              <HoverCard
                key={skill._id}
                delay={idx * 0.05}
                className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 hover:border-[#C9A45C] hover:bg-white transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-manrope font-semibold uppercase tracking-[0.15em] text-[#B8924A]">
                    {skill.category}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-[#F6EFE0] text-[#9F7A34] flex items-center justify-center group-hover:bg-[#0B192C] group-hover:text-[#C9A45C] transition-colors">
                    <Layers className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#0B192C] mb-2">
                  {skill.name}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {skill.description}
                </p>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CAREER JOURNEY PREVIEW */}
      <section className="py-12 md:py-20 bg-[#F8FAFC]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 md:mb-0">
            <SectionHeading
              eyebrow="13+ Year Trajectory"
              title="Career Journey Milestones"
              description="Key turning points, responsibilities, and lessons across every stage of growth."
            />
            <Link
              href="/career"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition md:mb-10 shrink-0"
            >
              <span>Explore Interactive Timeline</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {career.slice(0, 3).map((entry, idx) => (
              <HoverCard
                key={entry._id}
                delay={idx * 0.06}
                className="group rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#C9A45C] p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-xs font-semibold">
                      {entry.year}
                    </span>
                    <span className="text-xs text-[#64748B]">{entry.careerStage}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#0B192C] mb-1 group-hover:text-[#9F7A34] transition-colors">
                    {entry.title}
                  </h3>
                  {(entry.designation || entry.organization) && (
                    <p className="text-xs font-medium text-[#64748B] mb-3">
                      {[entry.designation, entry.organization].filter(Boolean).join(" • ")}
                    </p>
                  )}
                  <p className="text-sm text-[#475569] leading-relaxed line-clamp-4">
                    {entry.description}
                  </p>
                </div>
                <Link
                  href="/career"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] hover:text-[#B8924A] transition-colors"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Read Stage Details</span>
                  <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Link>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. EDUCATION PREVIEW & 8. FEATURED ACHIEVEMENTS */}
      <section className="py-12 md:py-20 bg-white border-y border-[#E2E8F0]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-2 mb-5 sm:mb-6">
              <div>
                <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#B8924A]">
                  Academic Foundation
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl md:text-3xl font-bold text-[#0B192C] mt-1">
                  Education &amp; Certifications
                </h2>
              </div>
              <Link
                href="/education"
                className="text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition-colors whitespace-nowrap shrink-0"
              >
                View All →
              </Link>
            </div>
            <div className="space-y-3.5 sm:space-y-4">
              {educations.slice(0, 3).map((edu, idx) => (
                <HoverCard
                  key={edu._id}
                  delay={idx * 0.05}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white hover:border-[#C9A45C] p-4 sm:p-5 flex gap-3.5 sm:gap-4 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0B192C] text-[#C9A45C] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#9F7A34]">{edu.category}</p>
                    <h3 className="font-editorial text-base sm:text-lg font-bold text-[#0B192C]">
                      {edu.qualificationName}
                    </h3>
                    <p className="text-sm text-[#475569]">{edu.institutionName}</p>
                    {(edu.startYear || edu.completionYear) && (
                      <p className="text-xs text-[#64748B] mt-1">
                        {[edu.startYear, edu.completionYear].filter(Boolean).join(" – ")}
                      </p>
                    )}
                  </div>
                </HoverCard>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-2 mb-5 sm:mb-6">
              <div>
                <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#B8924A]">
                  Recognition &amp; Impact
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl md:text-3xl font-bold text-[#0B192C] mt-1">
                  Featured Achievements
                </h2>
              </div>
              <Link
                href="/achievements"
                className="text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition-colors whitespace-nowrap shrink-0"
              >
                View All →
              </Link>
            </div>
            <div className="space-y-3.5 sm:space-y-4">
              {featuredAchievements.map((ach, idx) => (
                <HoverCard
                  key={ach._id}
                  delay={idx * 0.05}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white hover:border-[#C9A45C] p-4 sm:p-5 flex gap-3.5 sm:gap-4 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F6EFE0] text-[#9F7A34] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#9F7A34]">{ach.category}</span>
                      <span>•</span>
                      <span>{ach.dateOrYear}</span>
                    </div>
                    <h3 className="font-editorial text-lg font-bold text-[#0B192C] mt-0.5">
                      {ach.title}
                    </h3>
                    <p className="text-sm text-[#475569] mt-1 line-clamp-2">
                      {ach.description}
                    </p>
                  </div>
                </HoverCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER OF TIMEPE ACCOUNTING SERVICES & SOFTWARE */}
      <section className="py-12 md:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <FadeUp className="relative overflow-hidden rounded-3xl bg-[#0B192C] text-white p-5 sm:p-8 lg:p-12 border border-[#1B365D] shadow-xl">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.14),transparent_65%)] pointer-events-none"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-[#102542] border border-[#C9A45C]/30 text-[10px] sm:text-[11px] font-manrope uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#C9A45C] font-semibold">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Founder Spotlight</span>
                  <span className="w-1 h-1 rounded-full bg-[#C9A45C]" />
                  <span>Surat, Gujarat</span>
                </div>

                <div className="flex items-center gap-3.5">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={fullName}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover object-top border-2 border-[#C9A45C]/70 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#102542] border-2 border-[#C9A45C]/60 flex items-center justify-center font-editorial font-bold text-[#C9A45C] text-lg shrink-0">
                      N
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-editorial text-base sm:text-lg font-bold text-white truncate">
                      {fullName}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[#C9A45C] truncate">
                      Founder &amp; Managing Director — TimePe Accounting Services
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-white leading-snug">
                    TimePe Accounting Services &amp; TimePe Accounting Software
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Founded from 13+ years of real-world Surat accounting highs, lows, and SME advisory—built so growing business owners never have to choose between disciplined books, timely GST compliance, and easy-to-use accounting software.
                  </p>
                </div>

                <blockquote className="rounded-xl bg-[#102542]/75 border-l-3 border-[#C9A45C] px-4 py-3 text-xs sm:text-sm italic text-slate-200 leading-relaxed">
                  “When accounting is simple, transparent, and consistent every week, business owners gain the confidence to focus on growth.”
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href="https://timepeservice.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#B8924A] text-white text-sm font-semibold hover:bg-[#9F7A34] hover:-translate-y-0.5 transition-all shadow-md"
                  >
                    <span>Visit TimePe Software</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                  <Link
                    href="/contact?type=Accounting+%26+Finance+Advisory"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#102542] border border-[#1B365D] text-sm font-medium text-white hover:border-[#C9A45C] transition"
                  >
                    <span>Book Consultation</span>
                  </Link>
                  <Link
                    href="/projects"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-[#C9A45C] hover:text-white transition"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3.5">
                {[
                  {
                    icon: Award,
                    title: "13+ Years Field Discipline",
                    text: "Built from real Surat audit, ledger, and SME taxation execution—not textbook theory.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Zero-Surprise Compliance",
                    text: "Weekly reconciliations, clean ITC tracking, and calm reporting before every deadline.",
                  },
                  {
                    icon: Laptop,
                    title: "Simple SME Software (timepeservice.com)",
                    text: "Practical billing, ledger clarity, and cloud-ready accounting built for business owners.",
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-2xl bg-[#102542]/80 border border-[#1B365D] p-4 sm:p-5 flex items-start gap-3.5"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#0B192C] border border-[#C9A45C]/30 text-[#C9A45C] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-editorial text-base font-bold text-white">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                          {pillar.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeUp>

          {/* Services Offered Under TimePe Accounting Services */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                title: "Bookkeeping & Monthly Close",
                tag: "Financial Accounting",
                enquiryType: "Accounting & Finance Advisory",
                desc: "Structured ledgers, bank & vendor reconciliations, Profit & Loss statements, and audit-ready financial reporting.",
              },
              {
                title: "GST, TDS & Tax Compliance",
                tag: "Tax Advisory",
                enquiryType: "Taxation & GST Consultation",
                desc: "Accurate GSTR-1 & GSTR-3B filings, ITC reconciliation, quarterly TDS returns, and proactive compliance guidance.",
              },
              {
                title: "TimePe Software Setup",
                tag: "Cloud Accounting",
                enquiryType: "TimePe Software Demo & Setup",
                desc: "Hands-on onboarding and workflow setup on TimePe Accounting Software (timepeservice.com) tailored for growing SMEs.",
              },
            ].map((service, idx) => (
              <HoverCard
                key={service.title}
                delay={idx * 0.05}
                className="rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#C9A45C] p-5 sm:p-6 flex flex-col justify-between transition-colors shadow-xs"
              >
                <div>
                  <span className="inline-block text-[11px] font-manrope font-semibold uppercase tracking-[0.16em] text-[#9F7A34] mb-2">
                    {service.tag}
                  </span>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#0B192C] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <Link
                  href={`/contact?type=${encodeURIComponent(service.enquiryType)}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] hover:text-[#9F7A34] transition-colors"
                >
                  <span>Enquire About This</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FEATURED PROFESSIONAL EXPERIENCE */}
      <section className="py-12 md:py-20 bg-[#F8FAFC]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 md:mb-0">
            <SectionHeading
              eyebrow="Employment History"
              title="Featured Professional Experience"
              description="Verified roles, key responsibilities, and organizational contributions."
            />
            <Link
              href="/experience"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition md:mb-10 shrink-0"
            >
              <span>Full Experience History</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="space-y-4">
            {experiences.slice(0, 3).map((exp, idx) => (
              <HoverCard
                key={exp._id}
                delay={idx * 0.05}
                className="rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#C9A45C] p-5 sm:p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 transition-colors"
              >
                <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#0B192C] text-[#C9A45C] flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#0B192C]">
                      {exp.designation}
                    </h3>
                    <p className="text-sm font-medium text-[#334155]">
                      {exp.companyName}
                      {exp.workLocation ? ` • ${exp.workLocation}` : ""}
                    </p>
                    <p className="text-sm text-[#64748B] mt-2 max-w-2xl">
                      {exp.companyDescription || exp.responsibilities[0]}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-left md:text-right">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#F6EFE0] text-[#9F7A34] text-xs font-semibold">
                    {exp.startDate} – {exp.isCurrent ? "Present" : exp.endDate || ""}
                  </span>
                  <p className="text-xs text-[#64748B] mt-1">{exp.employmentType}</p>
                </div>
              </HoverCard>
            ))}
          </div>
        </div>
      </section>

      {/* Featured quote */}
      {home?.philosophyQuote && (
        <section className="relative bg-[#0B192C] px-4 py-14 sm:py-20 text-white sm:px-6 md:py-24 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.12),transparent_60%)] pointer-events-none"
          />
          <FadeUp className="relative mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mb-6 sm:mb-8 h-px w-20 bg-[#C9A45C]"
              aria-hidden="true"
            />
            <blockquote className="font-editorial text-xl sm:text-3xl md:text-4xl font-medium italic leading-relaxed text-white">
              “{home.philosophyQuote}”
            </blockquote>
            <footer className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A45C]">
              — {home.philosophyAttribution || fullName}
            </footer>
          </FadeUp>
        </section>
      )}

      {/* 10. LATEST BLOG ARTICLES */}
      <section className="py-12 md:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 md:mb-0">
            <SectionHeading
              eyebrow="Editorial Insights"
              title="Latest Articles & Reflections"
              description="Writing on accounting discipline, GST compliance, financial clarity, and career lessons."
            />
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition md:mb-10 shrink-0"
            >
              <span>Browse All Articles</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.slice(0, 3).map((post, idx) => {
              const catName =
                typeof post.category === "object" && post.category
                  ? post.category.name
                  : "Insights";
              return (
                <HoverCard
                  key={post._id}
                  delay={idx * 0.05}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden hover:border-[#C9A45C] transition-colors"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group h-full flex flex-col"
                  >
                    {post.featuredImage ? (
                      <div className="overflow-hidden h-48">
                        <img
                          src={resolveAssetUrl(post.featuredImage)}
                          alt={post.featuredImageAlt || post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-40 bg-[#102542] flex items-center justify-center text-[#C9A45C]">
                        <BookOpen className="w-8 h-8 opacity-75 group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#64748B] mb-2">
                          <span className="font-semibold text-[#9F7A34]">{catName}</span>
                          <span>•</span>
                          <span>{post.readingTimeMinutes} min read</span>
                        </div>
                        <h3 className="font-editorial text-xl font-bold text-[#0B192C] group-hover:text-[#9F7A34] transition-colors leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-sm text-[#475569] mt-2 line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                      <p className="text-xs text-[#64748B] mt-4">
                        {formatDate(post.publishedAt || post.createdAt)}
                      </p>
                    </div>
                  </Link>
                </HoverCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. TESTIMONIALS PREVIEW */}
      {featuredTestimonials.length > 0 && (
        <section className="py-12 md:py-20 bg-[#F8FAFC]">
          <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7 md:mb-0">
              <SectionHeading
                eyebrow="Recommendations"
                title="Words from Colleagues & Clients"
              />
              <Link
                href="/testimonials"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition md:mb-10 shrink-0"
              >
                <span>All Testimonials</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredTestimonials.map((item, idx) => (
                <HoverCard
                  key={item._id}
                  delay={idx * 0.05}
                  className="rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#C9A45C] p-6 flex flex-col justify-between shadow-xs transition-colors"
                >
                  <div>
                    <Quote className="w-6 h-6 text-[#C9A45C] mb-3" />
                    <p className="text-sm text-[#334155] leading-relaxed italic">
                      “{item.content}”
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                    <p className="font-semibold text-sm text-[#0B192C]">
                      {item.personName}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {item.designation}
                      {item.companyName ? `, ${item.companyName}` : ""}
                    </p>
                  </div>
                </HoverCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13. CONTACT CTA */}
      <section className="py-12 md:py-20 bg-white border-t border-[#E2E8F0]">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <FadeUp className="relative overflow-hidden rounded-3xl bg-[#0B192C] text-white p-6 sm:p-10 md:p-14 text-center shadow-xl">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,164,92,0.16),transparent_55%)] pointer-events-none"
            />
            <div className="relative">
              <p className="font-manrope text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C9A45C] font-semibold mb-3">
                Professional Enquiries
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
                {home?.contactCtaTitle || "Let's Connect"}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-7 sm:mb-8 leading-relaxed">
                {home?.contactCtaDescription ||
                  "Open to meaningful professional conversations, advisory discussions, and business enquiries."}
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#B8924A] text-white font-semibold text-sm hover:bg-[#9F7A34] hover:-translate-y-0.5 transition-all shadow-md"
                >
                  <span>{home?.contactCtaButtonLabel || "Send an Enquiry"}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <ResumeDownloadButton
                  label="Download Resume"
                  resume={resume}
                  variant="outline"
                  className="w-full sm:w-auto !bg-transparent !text-white !border-white/25 hover:!border-[#C9A45C] !rounded-xl hover:-translate-y-0.5 transition-all"
                />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
