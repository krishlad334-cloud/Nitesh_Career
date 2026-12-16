"use client";

import { ChevronLeft, ChevronRight, ExternalLink, Quote } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { EmptyState, FadeUp, SectionHeading } from "@/components/shared/MotionPrimitives";
import { resolveAssetUrl } from "@/lib/api";
import type { TestimonialItem } from "@/types";

export function TestimonialsClient({ items }: { items: TestimonialItem[] }) {
  const featured = items.filter((t) => t.isFeatured);
  const carouselItems = featured.length > 0 ? featured : items;
  const [slideIdx, setSlideIdx] = useState(0);

  const currentSlide = carouselItems[slideIdx] || null;

  const prevSlide = () => {
    setSlideIdx((i) => (i === 0 ? carouselItems.length - 1 : i - 1));
  };

  const nextSlide = () => {
    setSlideIdx((i) => (i === carouselItems.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Endorsements & Trust"
          title="Testimonials & Recommendations"
          description="Verified words from clients, colleagues, business partners, and professional contacts."
        />

        {items.length === 0 ? (
          <EmptyState
            title="No Approved Testimonials Yet"
            description="Only approved testimonials appear publicly. Add or approve testimonials from Admin → Testimonials."
          />
        ) : (
          <>
            {/* Featured Slider */}
            {currentSlide && (
              <div className="rounded-3xl bg-[#0B192C] text-white p-5 sm:p-8 md:p-12 mb-8 sm:mb-12 relative shadow-xl overflow-hidden">
                <div className="max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
                  <Quote className="w-8 h-8 sm:w-9 sm:h-9 text-[#C9A45C] mx-auto" />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide._id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-5 sm:space-y-6"
                    >
                      <p className="font-editorial text-lg sm:text-2xl md:text-3xl italic leading-relaxed">
                        “{currentSlide.content}”
                      </p>
                      <div className="flex flex-col items-center gap-2 pt-2">
                        {currentSlide.photoUrl && (
                          <img
                            src={resolveAssetUrl(currentSlide.photoUrl)}
                            alt={currentSlide.personName}
                            className="w-14 h-14 rounded-full object-cover border-2 border-[#C9A45C]"
                          />
                        )}
                        <p className="font-semibold text-base text-white">
                          {currentSlide.personName}
                        </p>
                        <p className="text-xs font-manrope uppercase tracking-[0.15em] text-[#C9A45C]">
                          {currentSlide.designation}
                          {currentSlide.companyName ? ` • ${currentSlide.companyName}` : ""}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {carouselItems.length > 1 && (
                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous testimonial"
                        className="p-2 rounded-full bg-[#102542] border border-[#1B365D] hover:border-[#C9A45C] transition cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs text-slate-400">
                        {slideIdx + 1} / {carouselItems.length}
                      </span>
                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next testimonial"
                        className="p-2 rounded-full bg-[#102542] border border-[#1B365D] hover:border-[#C9A45C] transition cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item, idx) => (
                <FadeUp
                  key={item._id}
                  delay={idx * 0.04}
                  className="rounded-2xl bg-white border border-[#E2E8F0] p-6 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <Quote className="w-6 h-6 text-[#C9A45C] mb-3" />
                    <p className="text-sm text-[#334155] leading-relaxed italic">
                      “{item.content}”
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {item.photoUrl ? (
                        <img
                          src={resolveAssetUrl(item.photoUrl)}
                          alt={item.personName}
                          className="w-10 h-10 rounded-full object-cover border border-[#E2E8F0] shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#0B192C] text-[#C9A45C] flex items-center justify-center font-editorial font-bold text-sm shrink-0">
                          {item.personName.slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#0B192C] truncate">
                          {item.personName}
                        </p>
                        <p className="text-xs text-[#64748B] truncate">
                          {item.designation}
                          {item.companyName ? `, ${item.companyName}` : ""}
                        </p>
                      </div>
                    </div>

                    {item.linkedInUrl && (
                      <a
                        href={item.linkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.personName} LinkedIn`}
                        className="text-[#64748B] hover:text-[#0B192C] shrink-0"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </FadeUp>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
