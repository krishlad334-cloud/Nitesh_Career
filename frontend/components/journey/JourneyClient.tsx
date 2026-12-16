"use client";

import { BookOpenCheck, Lightbulb, Quote } from "lucide-react";
import React, { useMemo, useRef, useState } from "react";
import { EmptyState, FadeUp, SectionHeading } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { LifeLessonItem } from "@/types";

export function JourneyClient({ stories }: { stories: LifeLessonItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeStoryId, setActiveStoryId] = useState<string | null>(
    stories[0]?._id ?? null
  );
  const storyPanelRef = useRef<HTMLDivElement | null>(null);

  const handleSelectStory = (id: string) => {
    setActiveStoryId(id);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setTimeout(() => {
        storyPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(stories.map((s) => s.category)))],
    [stories]
  );

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? stories
        : stories.filter((s) => s.category === selectedCategory),
    [stories, selectedCategory]
  );

  const activeStory =
    filtered.find((s) => s._id === activeStoryId) || filtered[0] || null;

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Reflections & Philosophy"
          title="Life Lessons & Business Philosophy"
          description="Authentic reflections on career challenges, business ups and downs, discipline, leadership, and advice for young professionals."
        />

        {stories.length > 0 && (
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
            title="No Life Lessons Published Yet"
            description="Authentic personal stories and business philosophy notes can be added from Admin → Life Lessons & Philosophy."
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Story Cards Selector */}
            <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
              {filtered.map((story, idx) => {
                const isSelected = activeStory?._id === story._id;
                return (
                  <FadeUp key={story._id} delay={idx * 0.03}>
                    <button
                      type="button"
                      onClick={() => handleSelectStory(story._id)}
                      className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition cursor-pointer ${
                        isSelected
                          ? "bg-[#0B192C] text-white border-[#0B192C] shadow-md"
                          : "bg-white text-[#0B192C] border-[#E2E8F0] hover:border-[#C9A45C]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs mb-2">
                        <span
                          className={`font-semibold ${
                            isSelected ? "text-[#C9A45C]" : "text-[#9F7A34]"
                          }`}
                        >
                          {story.category}
                        </span>
                        {story.dateOrYear && (
                          <span className={isSelected ? "text-slate-300" : "text-[#64748B]"}>
                            {story.dateOrYear}
                          </span>
                        )}
                      </div>
                      <h3 className="font-editorial text-xl font-bold leading-snug">
                        {story.title}
                      </h3>
                      <p
                        className={`text-sm mt-2 line-clamp-2 ${
                          isSelected ? "text-slate-300" : "text-[#475569]"
                        }`}
                      >
                        {story.shortIntroduction}
                      </p>
                    </button>
                  </FadeUp>
                );
              })}
            </div>

            {/* Long-form Editorial Story View */}
            {activeStory && (
              <div
                ref={storyPanelRef}
                className="scroll-mt-24 lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-7 md:p-10 shadow-xs space-y-5 sm:space-y-6"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-3 py-1 rounded-full bg-[#F6EFE0] text-[#9F7A34] font-semibold">
                    {activeStory.category}
                  </span>
                  {activeStory.dateOrYear && (
                    <span className="text-[#64748B] font-medium">
                      {activeStory.dateOrYear}
                    </span>
                  )}
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0B192C] leading-tight">
                  {activeStory.title}
                </h2>

                <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-medium">
                  {activeStory.shortIntroduction}
                </p>

                {activeStory.imageUrl && (
                  <img
                    src={resolveAssetUrl(activeStory.imageUrl)}
                    alt={activeStory.title}
                    className="w-full max-h-80 object-cover rounded-xl border border-[#E2E8F0]"
                  />
                )}

                {activeStory.featuredQuote && (
                  <blockquote className="rounded-xl bg-[#F8FAFC] border-l-4 border-[#B8924A] p-4 sm:p-5 flex gap-3 items-start">
                    <Quote className="w-5 h-5 text-[#B8924A] shrink-0 mt-1" />
                    <p className="font-editorial text-base sm:text-lg italic text-[#0B192C]">
                      “{activeStory.featuredQuote}”
                    </p>
                  </blockquote>
                )}

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-manrope font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                    <BookOpenCheck className="w-4 h-4 text-[#B8924A]" />
                    <span>Full Story</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#334155] leading-[1.85] whitespace-pre-line">
                    {activeStory.fullStory}
                  </p>
                </div>

                <div className="rounded-xl bg-[#0B192C] text-white p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-manrope font-semibold uppercase tracking-[0.18em] text-[#C9A45C] mb-2">
                    <Lightbulb className="w-4 h-4" />
                    <span>Key Lesson Learned</span>
                  </div>
                  <p className="font-editorial text-base sm:text-lg leading-relaxed">
                    {activeStory.importantLesson}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
