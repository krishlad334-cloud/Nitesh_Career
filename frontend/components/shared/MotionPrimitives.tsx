"use client";

import { motion } from "framer-motion";
import React from "react";

export function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignment} mb-10 md:mb-12`}>
      <p className="font-manrope text-xs font-semibold uppercase tracking-[0.22em] text-[#B8924A] mb-3">
        {eyebrow}
      </p>
      <h2 className="font-editorial text-3xl md:text-4xl font-bold text-[#0B192C] tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base md:text-lg text-[#64748B] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-[#D6D1C4] bg-white/80 p-10 text-center">
      <p className="font-editorial text-xl font-semibold text-[#0B192C] mb-2">
        {title}
      </p>
      <p className="text-sm text-[#64748B] max-w-md mx-auto">{description}</p>
    </div>
  );
}
