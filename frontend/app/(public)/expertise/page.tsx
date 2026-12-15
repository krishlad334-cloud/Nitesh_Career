import type { Metadata } from "next";
import { ExpertiseClient } from "@/components/expertise/ExpertiseClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { SkillItem } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/expertise", {
    title: "Skills & Expertise",
    description:
      "Accounting, GST, Income Tax, TDS, budgeting, Tally, and ERP expertise of Nitesh Malviya.",
  });
}

export default async function ExpertisePage() {
  const skills = await serverFetchApi<SkillItem[]>("/skills", []);
  return <ExpertiseClient skills={skills} />;
}
