import { jsPDF } from "jspdf";
import type { EducationItem, ExperienceItem, Profile, SkillItem } from "@/types";

export function formatDate(dateString?: string | null): string {
  if (!dateString) return "";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function slugifyText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function generateVerifiedResumePdf(params: {
  profile: Profile | null;
  experiences: ExperienceItem[];
  educations: EducationItem[];
  skills: SkillItem[];
}): void {
  const { profile, experiences, educations, skills } = params;
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > 790) {
      doc.addPage();
      y = 50;
    }
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(11, 25, 44);
  doc.text(profile?.fullName || "Nitesh Malviya", margin, y);
  y += 20;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11.5);
  doc.setTextColor(159, 122, 52);
  doc.text(
    `${profile?.designation || "Accounting & Finance Professional"} (${profile?.experienceYears || "13+ Years"})`,
    margin,
    y
  );
  y += 16;

  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const contactParts = [profile?.email, profile?.phone, profile?.location].filter(Boolean);
  if (contactParts.length > 0) {
    doc.text(contactParts.join("  |  "), margin, y);
    y += 18;
  }

  doc.setDrawColor(201, 164, 92);
  doc.setLineWidth(1);
  doc.line(margin, y, pageWidth - margin, y);
  y += 18;

  if (profile?.shortIntroduction) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(11, 25, 44);
    doc.text("PROFESSIONAL SUMMARY", margin, y);
    y += 14;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(51, 65, 85);
    const lines = doc.splitTextToSize(profile.shortIntroduction, maxWidth) as string[];
    doc.text(lines, margin, y);
    y += lines.length * 13 + 12;
  }

  if (experiences.length > 0) {
    ensureSpace(40);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(11, 25, 44);
    doc.text("PROFESSIONAL EXPERIENCE", margin, y);
    y += 15;

    for (const exp of experiences) {
      ensureSpace(60);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(16, 37, 66);
      doc.text(`${exp.designation} — ${exp.companyName}`, margin, y);
      y += 13;

      doc.setFont("helvetica", "italic");
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(
        `${exp.startDate} – ${exp.isCurrent ? "Present" : exp.endDate || ""}${exp.workLocation ? ` | ${exp.workLocation}` : ""}`,
        margin,
        y
      );
      y += 13;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      for (const item of exp.responsibilities.slice(0, 4)) {
        const wrapped = doc.splitTextToSize(`• ${item}`, maxWidth - 10) as string[];
        ensureSpace(wrapped.length * 12);
        doc.text(wrapped, margin + 6, y);
        y += wrapped.length * 12 + 2;
      }
      y += 8;
    }
  }

  if (educations.length > 0) {
    ensureSpace(40);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(11, 25, 44);
    doc.text("EDUCATION & CERTIFICATIONS", margin, y);
    y += 15;

    for (const edu of educations) {
      ensureSpace(34);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(16, 37, 66);
      doc.text(edu.qualificationName, margin, y);
      y += 12;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.2);
      doc.setTextColor(71, 85, 105);
      doc.text(
        `${edu.institutionName}${edu.completionYear ? ` (${edu.completionYear})` : ""}`,
        margin,
        y
      );
      y += 15;
    }
  }

  if (skills.length > 0) {
    ensureSpace(40);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(11, 25, 44);
    doc.text("CORE SKILLS & EXPERTISE", margin, y);
    y += 15;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    const skillNames = skills.map((s) => s.name).join("  •  ");
    const wrappedSkills = doc.splitTextToSize(skillNames, maxWidth) as string[];
    doc.text(wrappedSkills, margin, y);
  }

  const safeName = (profile?.fullName || "Nitesh-Malviya").replace(/\s+/g, "-");
  doc.save(`${safeName}-Resume.pdf`);
}
