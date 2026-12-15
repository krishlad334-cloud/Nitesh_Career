"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  Quote,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { FadeUp, SectionHeading } from "@/components/shared/MotionPrimitives";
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
  const designation = profile?.designation || "Accounting & Finance Professional";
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
    "An accounting professional with a journey shaped by financial knowledge, business understanding, professional experience, and continuous learning.";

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
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,164,92,0.16),transparent_48%)]"
        />
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-16 md:py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="space-y-3">
                <p className="text-sm font-manrope font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
                  {fullName}
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.12] tracking-tight text-white">
                  {heroHeadline}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {heroSubheadline}
              </p>

              {profile?.tagline && profile.tagline !== heroHeadline && (
                <p className="text-sm italic text-[#C9A45C] font-editorial">
                  “{profile.tagline}”
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/career"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B8924A] text-white text-sm font-semibold hover:bg-[#9F7A34] transition shadow-sm"
                >
                  <span>{home?.heroPrimaryCtaLabel || "Explore My Journey"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <ResumeDownloadButton
                  label={home?.heroResumeCtaLabel || "Download Resume"}
                  resume={resume}
                  variant="outline"
                  className="!bg-transparent !text-white !border-white/25 hover:!border-[#C9A45C] hover:!text-[#C9A45C]"
                />

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#102542] border border-[#1B365D] text-sm font-medium text-slate-200 hover:border-[#C9A45C] hover:text-white transition"
                >
                  <span>{home?.heroSecondaryCtaLabel || "Contact Me"}</span>
                </Link>

              </div>
            </motion.div>

            {/* Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative max-w-lg mx-auto">
                <div className="absolute -inset-3 rounded-3xl border border-[#C9A45C]/25 -rotate-2 pointer-events-none" />
                <div className="relative rounded-2xl overflow-hidden bg-[#102542] border border-[#1B365D] shadow-2xl">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={`${fullName} — ${designation}`}
                      className="w-full aspect-[4/4.5] object-cover"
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
                  <div className="p-5 bg-[#081221]/95 border-t border-[#1B365D] flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">{fullName}</p>
                      <p className="text-xs text-slate-400">
                        {profile?.location || "Accounting & Finance"}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#C9A45C]/15 border border-[#C9A45C]/40 text-xs font-medium text-[#C9A45C]">
                      {experienceYears}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PROFESSIONAL INTRODUCTION & 4. VERIFIED EXPERIENCE STATISTICS */}
      <section className="py-16 md:py-20 bg-white border-b border-[#E7E4DC]">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <FadeUp className="lg:col-span-7 space-y-4">
              <p className="font-manrope text-xs font-semibold uppercase tracking-[0.22em] text-[#B8924A]">
                Professional Introduction
              </p>
              <h2 className="font-editorial text-3xl md:text-4xl font-bold text-[#0B192C] leading-tight">
                {home?.introSectionTitle ||
                  "Thirteen Years of Grounded Financial Perspective"}
              </h2>
              <p className="text-base md:text-lg text-[#475569] leading-relaxed">
                {home?.introSectionDescription || profile?.shortIntroduction}
              </p>
            </FadeUp>

            {home?.showExperienceStats !== false &&
              profile?.verifiedStats &&
              profile.verifiedStats.length > 0 && (
                <FadeUp delay={0.1} className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  {profile.verifiedStats.map((stat, idx) => (
                    <div
                      key={`${stat.label}-${idx}`}
                      className="rounded-xl border border-[#E7E4DC] bg-[#FAF9F6] p-5 flex items-start justify-between gap-4"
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
                    </div>
                  ))}
                </FadeUp>
              )}
          </div>
        </div>
      </section>

      {/* 3. ABOUT ME PREVIEW */}
      <section className="py-16 md:py-20 bg-[#FAF9F6]">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="rounded-2xl bg-white border border-[#E7E4DC] p-8 md:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <FadeUp className="lg:col-span-8 space-y-4">
              <p className="font-manrope text-xs font-semibold uppercase tracking-[0.22em] text-[#B8924A]">
                About Me
              </p>
              <h2 className="font-editorial text-3xl font-bold text-[#0B192C]">
                {home?.aboutPreviewTitle || about?.headline || "The Person Behind the Practice"}
              </h2>
              <p className="text-[#475569] leading-relaxed">
                {home?.aboutPreviewSummary ||
                  about?.professionalIntroduction ||
                  profile?.shortIntroduction}
              </p>
              {about?.workPhilosophy && (
                <p className="text-sm text-[#334155] border-l-2 border-[#B8924A] pl-4 italic">
                  {about.workPhilosophy}
                </p>
              )}
            </FadeUp>
            <FadeUp delay={0.1} className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B192C] text-white text-sm font-medium hover:bg-[#102542] transition"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 5. SKILLS AND EXPERTISE PREVIEW */}
      <section className="py-16 md:py-20 bg-white border-y border-[#E7E4DC]">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Accounting, Taxation & Financial Expertise"
              description="Practical competencies developed across years of day-to-day financial stewardship."
            />
            <Link
              href="/expertise"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition mb-10 shrink-0"
            >
              <span>View All Expertise</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.slice(0, 6).map((skill, idx) => (
              <FadeUp
                key={skill._id}
                delay={idx * 0.05}
                className="rounded-xl border border-[#E7E4DC] bg-[#FAF9F6] p-6 hover:border-[#C9A45C] transition"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-manrope font-semibold uppercase tracking-[0.15em] text-[#B8924A]">
                    {skill.category}
                  </span>
                  <Layers className="w-4 h-4 text-[#64748B]" />
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#0B192C] mb-2">
                  {skill.name}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {skill.description}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CAREER JOURNEY PREVIEW */}
      <section className="py-16 md:py-20 bg-[#FAF9F6]">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="13+ Year Trajectory"
              title="Career Journey Milestones"
              description="Key turning points, responsibilities, and lessons across every stage of growth."
            />
            <Link
              href="/career"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition mb-10 shrink-0"
            >
              <span>Explore Interactive Timeline</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {career.slice(0, 3).map((entry, idx) => (
              <FadeUp
                key={entry._id}
                delay={idx * 0.06}
                className="rounded-2xl bg-white border border-[#E7E4DC] p-6 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#F6EFE0] text-[#9F7A34] text-xs font-semibold">
                      {entry.year}
                    </span>
                    <span className="text-xs text-[#64748B]">{entry.careerStage}</span>
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#0B192C] mb-1">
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
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B192C] hover:text-[#B8924A]"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Read Stage Details</span>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 7. EDUCATION PREVIEW & 8. FEATURED ACHIEVEMENTS */}
      <section className="py-16 md:py-20 bg-white border-y border-[#E7E4DC]">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#B8924A]">
                  Academic Foundation
                </p>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[#0B192C] mt-1">
                  Education & Certifications
                </h2>
              </div>
              <Link
                href="/education"
                className="text-sm font-semibold text-[#0B192C] hover:text-[#B8924A]"
              >
                View All →
              </Link>
            </div>
            <div className="space-y-4">
              {educations.slice(0, 3).map((edu) => (
                <div
                  key={edu._id}
                  className="rounded-xl border border-[#E7E4DC] bg-[#FAF9F6] p-5 flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0B192C] text-[#C9A45C] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#9F7A34]">{edu.category}</p>
                    <h3 className="font-editorial text-lg font-bold text-[#0B192C]">
                      {edu.qualificationName}
                    </h3>
                    <p className="text-sm text-[#475569]">{edu.institutionName}</p>
                    {(edu.startYear || edu.completionYear) && (
                      <p className="text-xs text-[#64748B] mt-1">
                        {[edu.startYear, edu.completionYear].filter(Boolean).join(" – ")}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#B8924A]">
                  Recognition & Impact
                </p>
                <h2 className="font-editorial text-2xl md:text-3xl font-bold text-[#0B192C] mt-1">
                  Featured Achievements
                </h2>
              </div>
              <Link
                href="/achievements"
                className="text-sm font-semibold text-[#0B192C] hover:text-[#B8924A]"
              >
                View All →
              </Link>
            </div>
            <div className="space-y-4">
              {featuredAchievements.map((ach) => (
                <div
                  key={ach._id}
                  className="rounded-xl border border-[#E7E4DC] bg-[#FAF9F6] p-5 flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F6EFE0] text-[#9F7A34] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FEATURED PROFESSIONAL EXPERIENCE */}
      <section className="py-16 md:py-20 bg-[#FAF9F6]">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Employment History"
              title="Featured Professional Experience"
              description="Verified roles, key responsibilities, and organizational contributions."
            />
            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition mb-10 shrink-0"
            >
              <span>Full Experience History</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {experiences.slice(0, 3).map((exp) => (
              <FadeUp
                key={exp._id}
                className="rounded-2xl bg-white border border-[#E7E4DC] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0B192C] text-[#C9A45C] flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-[#0B192C]">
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
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Featured quote */}
      {home?.philosophyQuote && (
        <section className="bg-[#0B192C] px-4 py-20 text-white sm:px-6 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-8 h-px w-16 bg-[#C9A45C]" aria-hidden="true" />
            <blockquote className="font-editorial text-2xl sm:text-3xl md:text-4xl font-medium italic leading-relaxed text-white">
              “{home.philosophyQuote}”
            </blockquote>
            <footer className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A45C]">
              — {home.philosophyAttribution || fullName}
            </footer>
          </div>
        </section>
      )}

      {/* 10. LATEST BLOG ARTICLES */}
      <section className="py-16 md:py-20 bg-white border-b border-[#E7E4DC]">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Editorial Insights"
              title="Latest Articles & Reflections"
              description="Writing on accounting discipline, GST compliance, financial clarity, and career lessons."
            />
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition mb-10 shrink-0"
            >
              <span>Browse All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.slice(0, 3).map((post) => {
              const catName =
                typeof post.category === "object" && post.category
                  ? post.category.name
                  : "Insights";
              return (
                <Link
                  key={post._id}
                  href={`/blog/${post.slug}`}
                  className="group rounded-2xl border border-[#E7E4DC] bg-[#FAF9F6] overflow-hidden flex flex-col hover:border-[#C9A45C] transition"
                >
                  {post.featuredImage ? (
                    <img
                      src={resolveAssetUrl(post.featuredImage)}
                      alt={post.featuredImageAlt || post.title}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-40 bg-[#102542] flex items-center justify-center text-[#C9A45C]">
                      <BookOpen className="w-8 h-8 opacity-75" />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#64748B] mb-2">
                        <span className="font-semibold text-[#9F7A34]">{catName}</span>
                        <span>•</span>
                        <span>{post.readingTimeMinutes} min read</span>
                      </div>
                      <h3 className="font-editorial text-xl font-bold text-[#0B192C] group-hover:text-[#9F7A34] transition leading-snug">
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. TESTIMONIALS PREVIEW */}
      {featuredTestimonials.length > 0 && (
        <section className="py-16 md:py-20 bg-[#FAF9F6]">
          <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <SectionHeading
                eyebrow="Recommendations"
                title="Words from Colleagues & Clients"
              />
              <Link
                href="/testimonials"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#B8924A] transition mb-10 shrink-0"
              >
                <span>All Testimonials</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredTestimonials.map((item) => (
                <div
                  key={item._id}
                  className="rounded-2xl bg-white border border-[#E7E4DC] p-6 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <Quote className="w-6 h-6 text-[#C9A45C] mb-3" />
                    <p className="text-sm text-[#334155] leading-relaxed italic">
                      “{item.content}”
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F1EDE3]">
                    <p className="font-semibold text-sm text-[#0B192C]">
                      {item.personName}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {item.designation}
                      {item.companyName ? `, ${item.companyName}` : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13. CONTACT CTA */}
      <section className="py-16 md:py-20 bg-white border-t border-[#E7E4DC]">
        <div className="w-full max-w-none mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="rounded-3xl bg-[#0B192C] text-white p-8 md:p-14 text-center shadow-xl">
            <p className="font-manrope text-xs uppercase tracking-[0.22em] text-[#C9A45C] font-semibold mb-3">
              Professional Enquiries
            </p>
            <h2 className="font-editorial text-3xl md:text-4xl font-bold mb-4">
              {home?.contactCtaTitle || "Let's Connect"}
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              {home?.contactCtaDescription ||
                "Open to meaningful professional conversations, advisory discussions, and business enquiries."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#B8924A] text-white font-semibold text-sm hover:bg-[#9F7A34] transition"
              >
                <span>{home?.contactCtaButtonLabel || "Send an Enquiry"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <ResumeDownloadButton
                label="Download Resume"
                resume={resume}
                variant="outline"
                className="!bg-transparent !text-white !border-white/25 hover:!border-[#C9A45C]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
