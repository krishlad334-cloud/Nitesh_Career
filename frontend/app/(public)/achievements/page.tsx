import type { Metadata } from "next";
import { AchievementsClient } from "@/components/achievements/AchievementsClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { AchievementItem } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/achievements", {
    title: "Achievements & Milestones",
    description:
      "Key career achievements, awards, recognitions, and milestones of Nitesh Malviya.",
  });
}

export default async function AchievementsPage() {
  const items = await serverFetchApi<AchievementItem[]>("/achievements", []);
  return <AchievementsClient items={items} />;
}
