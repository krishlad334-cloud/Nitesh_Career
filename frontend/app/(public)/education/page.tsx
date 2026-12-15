import type { Metadata } from "next";
import { EducationClient } from "@/components/education/EducationClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { EducationItem } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/education", {
    title: "Education & Certifications",
    description:
      "Verified academic education, accounting qualifications, and certifications of Nitesh Malviya.",
  });
}

export default async function EducationPage() {
  const items = await serverFetchApi<EducationItem[]>("/education", []);
  return <EducationClient items={items} />;
}
