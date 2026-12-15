import type { Metadata } from "next";
import { JourneyClient } from "@/components/journey/JourneyClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { LifeLessonItem } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/journey", {
    title: "Life Lessons & Philosophy",
    description:
      "Personal life lessons, business ups and downs, leadership philosophy, and career reflections by Nitesh Malviya.",
  });
}

export default async function JourneyPage() {
  const stories = await serverFetchApi<LifeLessonItem[]>("/life-lessons", []);
  return <JourneyClient stories={stories} />;
}
