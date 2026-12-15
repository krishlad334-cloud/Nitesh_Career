"use client";

import { Download, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";
import { resolveAssetUrl } from "@/lib/api";
import {
  educationService,
  experienceService,
  resumeService,
  singletonService,
  skillService,
} from "@/services";
import type { ResumeData } from "@/types";
import { generateVerifiedResumePdf } from "@/utils/format";

export function ResumeDownloadButton({
  label = "Download Resume",
  resume,
  variant = "outline",
  className = "",
}: {
  label?: string;
  resume?: ResumeData | null;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
}) {
  const [downloading, setDownloading] = useState(false);

  if (resume && resume.isVisible === false) {
    return null;
  }

  const handleDownload = async () => {
    setDownloading(true);
    try {
      let currentResume = resume;
      if (currentResume === undefined) {
        const res = await resumeService.get();
        currentResume = res.data.data;
      }

      if (currentResume?.fileUrl) {
        const resolved = resolveAssetUrl(currentResume.fileUrl);
        window.open(resolved, "_blank", "noopener,noreferrer");
        toast.success("Opening resume PDF");
        return;
      }

      if (currentResume && currentResume.useGeneratedFallback === false) {
        toast.info("Resume file has not been uploaded yet.");
        return;
      }

      const [profileRes, expRes, eduRes, skillRes] = await Promise.all([
        singletonService.getProfile(),
        experienceService.list(),
        educationService.list(),
        skillService.list(),
      ]);

      generateVerifiedResumePdf({
        profile: profileRes.data.data,
        experiences: expRes.data.data || [],
        educations: eduRes.data.data || [],
        skills: skillRes.data.data || [],
      });
      toast.success("Generated and downloaded resume PDF");
    } catch {
      toast.error("Unable to download resume right now.");
    } finally {
      setDownloading(false);
    }
  };

  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition cursor-pointer disabled:opacity-60";
  const variantStyles =
    variant === "primary"
      ? "bg-[#B8924A] text-white hover:bg-[#9F7A34] px-5 py-3 shadow-sm"
      : variant === "ghost"
        ? "text-[#0B192C] hover:text-[#B8924A] px-3 py-2"
        : "border border-[#0B192C]/20 bg-white text-[#0B192C] hover:border-[#B8924A] hover:text-[#9F7A34] px-5 py-3";

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={downloading}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {downloading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Download className="w-4 h-4" />
      )}
      <span>{label}</span>
    </button>
  );
}
