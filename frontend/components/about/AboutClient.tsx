"use client";

import { ArrowRight, BookMarked, Compass, HeartHandshake, Quote, ShieldCheck, Target, User } from "lucide-react";
import Link from "next/link";
import React from "react";
import { EmptyState, FadeUp, SectionHeading } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { AboutContent, Profile } from "@/types";

export function AboutClient({
  about,
  profile,
}: {
  about: AboutContent | null;
  profile: Profile | null;
}) {
  const configuredPhoto = about?.profileImageUrl || profile?.profilePhotoUrl;
  const photoUrl = configuredPhoto
    ? resolveAssetUrl(configuredPhoto)
    : "/images/nitesh-malviya.png";
  const fullName = profile?.fullName || "Nitesh Malviya";

  const narrativeSections = [
    { label: "Professional Introduction", icon: User, text: about?.professionalIntroduction },
    { label: "Personal Background", icon: Compass, text: about?.personalBackground },
    { label: "Career Starting Point", icon: BookMarked, text: about?.careerStartingPoint },
    { label: "Interest in Accounting & Finance", icon: Target, text: about?.interestInAccounting },
    { label: "Professional Development", icon: ArrowRight, text: about?.professionalDevelopment },
    { label: "Work Philosophy", icon: ShieldCheck, text: about?.workPhilosophy },
    { label: "Personal Values", icon: HeartHandshake, text: about?.personalValues },
    { label: "Professional Ethics", icon: ShieldCheck, text: about?.professionalEthics },
    { label: "Leadership Approach", icon: Compass, text: about?.leadershipApproach },
    { label: "Continuous Learning", icon: BookMarked, text: about?.continuousLearning },
    { label: "Future Goals", icon: Target, text: about?.futureGoals },
  ].filter((item) => item.text && item.text.trim().length > 0);

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="About Me"
          title={about?.headline || `The Journey & Philosophy of ${fullName}`}
          description={profile?.shortIntroduction}
        />

        {/* Editorial Top Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 mb-10 md:mb-14 items-start">
          <FadeUp className="lg:col-span-4 max-w-sm w-full mx-auto lg:max-w-none">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-xs lg:sticky lg:top-24">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={fullName}
                  className="w-full aspect-[4/4.3] object-cover object-top"
                />
              ) : (
                <div className="w-full aspect-[4/4] bg-[#0B192C] flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-24 h-24 rounded-full border-2 border-[#C9A45C]/60 flex items-center justify-center font-editorial text-3xl font-bold text-[#C9A45C] mb-4">
                    {fullName
                      .split(" ")
                      .map((p) => p[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <p className="font-editorial text-xl font-bold text-white">{fullName}</p>
                  <p className="text-xs font-manrope uppercase tracking-[0.18em] text-[#C9A45C] mt-1">
                    {profile?.designation || "Founder of TimePe Accounting Services"}
                  </p>
                </div>
              )}

              <div className="p-6 space-y-3 border-t border-[#E2E8F0]">
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Experience</span>
                  <span className="font-semibold text-[#0B192C]">
                    {profile?.experienceYears || "13+ Years"}
                  </span>
                </div>
                {profile?.location && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#64748B]">Location</span>
                    <span className="font-semibold text-[#0B192C]">{profile.location}</span>
                  </div>
                )}
                <div className="pt-3 flex flex-col gap-2">
                  <Link
                    href="/career"
                    className="w-full text-center px-4 py-2.5 rounded-lg bg-[#0B192C] text-white text-sm font-medium hover:bg-[#102542] transition"
                  >
                    Explore Career Timeline
                  </Link>
                  <Link
                    href="/experience"
                    className="w-full text-center px-4 py-2.5 rounded-lg border border-[#E2E8F0] text-sm font-medium text-[#1E293B] hover:bg-[#F8FAFC] transition"
                  >
                    View Work Experience
                  </Link>
                </div>
              </div>
            </div>
          </FadeUp>

          <div className="lg:col-span-8 space-y-6">
            {narrativeSections.length === 0 ? (
              <EmptyState
                title="About Me Content Not Configured"
                description="Add personal background, work philosophy, and values in Admin → About Me."
              />
            ) : (
              narrativeSections.map((sec, idx) => {
                const Icon = sec.icon;
                return (
                  <FadeUp
                    key={sec.label}
                    delay={idx * 0.03}
                    className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 md:p-8"
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <Icon className="w-4 h-4 text-[#B8924A]" />
                      <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#9F7A34]">
                        {sec.label}
                      </h3>
                    </div>
                    <p className="text-[#334155] leading-relaxed whitespace-pre-line">
                      {sec.text}
                    </p>
                  </FadeUp>
                );
              })
            )}

            {/* Dynamic Editorial Content Blocks */}
            {about?.contentBlocks &&
              about.contentBlocks.map((block, idx) => (
                <FadeUp
                  key={`${block.heading}-${idx}`}
                  className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 md:p-8 space-y-4"
                >
                  <h3 className="font-editorial text-2xl font-bold text-[#0B192C]">
                    {block.heading}
                  </h3>
                  {block.imageUrl && (
                    <img
                      src={resolveAssetUrl(block.imageUrl)}
                      alt={block.heading}
                      className="w-full max-h-80 object-cover rounded-xl border border-[#E2E8F0]"
                    />
                  )}
                  <p className="text-[#334155] leading-relaxed whitespace-pre-line">
                    {block.body}
                  </p>
                </FadeUp>
              ))}
          </div>
        </div>

        {/* Highlighted Quotes */}
        {about?.highlightedQuotes && about.highlightedQuotes.length > 0 && (
          <div className="mb-10 md:mb-14 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {about.highlightedQuotes.map((q, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#0B192C] text-white p-5 sm:p-7 flex gap-3.5 sm:gap-4 items-start"
              >
                <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-[#C9A45C] shrink-0 mt-1" />
                <p className="font-editorial text-base sm:text-lg italic leading-relaxed">“{q}”</p>
              </div>
            ))}
          </div>
        )}

        {/* Important Milestones */}
        {about?.importantMilestones && about.importantMilestones.length > 0 && (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-8">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0B192C] mb-5 sm:mb-6">
              Important Personal & Career Milestones
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {about.importantMilestones.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <span className="text-xs font-semibold text-[#9F7A34] bg-[#F6EFE0] px-2.5 py-1 rounded-md">
                    {m.year}
                  </span>
                  <h3 className="font-editorial text-lg font-bold text-[#0B192C] mt-3">
                    {m.title}
                  </h3>
                  <p className="text-sm text-[#475569] mt-1 leading-relaxed">{m.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
