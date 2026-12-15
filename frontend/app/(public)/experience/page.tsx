import type { Metadata } from "next";
import { ExperienceClient } from "@/components/experience/ExperienceClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { ExperienceItem } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/experience", {
    title: "Professional Experience",
    description:
      "Employment history, roles, responsibilities, and organizational contributions of Nitesh Malviya.",
  });
}

export default async function ExperiencePage() {
  const items = await serverFetchApi<ExperienceItem[]>("/experience", []);
  return <ExperienceClient items={items} />;
}
