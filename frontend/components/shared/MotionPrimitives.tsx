"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/utils/contact";

export function PublicMain({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  return (
    <main className={`flex-1 ${isHome ? "" : "pt-5 sm:pt-6 md:pt-28 pb-24 md:pb-10"}`}>
      {children}
    </main>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#B8924A] via-[#DFBE78] to-[#9F7A34] origin-left z-50 pointer-events-none"
    />
  );
}

export function FloatingBackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const show = latest > 420;
    if (show !== visible) setVisible(show);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B192C] text-[#C9A45C] border border-[#C9A45C]/40 shadow-lg flex items-center justify-center hover:bg-[#102542] hover:border-[#C9A45C] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function FloatingWhatsAppButton({
  phone,
  fullName,
}: {
  phone?: string | null;
  fullName?: string | null;
}) {
  const message = `Hello ${fullName ? fullName.split(" ")[0] : "Nitesh"} ji, I visited your website and would like to connect regarding an enquiry.`;
  const href = buildWhatsAppUrl(phone, message);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.25 }}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-[76px] right-3.5 md:bottom-6 md:right-6 z-40 h-11 w-11 md:w-auto md:h-12 md:px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_10px_26px_rgba(37,211,102,0.38)] flex items-center justify-center gap-2 transition-colors"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden md:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp
      </span>
    </motion.a>
  );
}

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HoverCard({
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`transition-shadow duration-300 hover:shadow-lg ${className}`}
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
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl ${alignment} mb-6 md:mb-12`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-2.5 sm:mb-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-[2px] w-6 rounded-full bg-[#B8924A]" aria-hidden="true" />
        <p className="font-manrope text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#B8924A]">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 sm:mt-3 text-sm sm:text-base md:text-lg text-[#64748B] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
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
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white/80 p-10 text-center"
    >
      <p className="font-editorial text-xl font-semibold text-[#0B192C] mb-2">
        {title}
      </p>
      <p className="text-sm text-[#64748B] max-w-md mx-auto">{description}</p>
    </motion.div>
  );
}
