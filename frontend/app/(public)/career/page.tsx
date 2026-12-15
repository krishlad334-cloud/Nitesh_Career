import type { Metadata } from "next";
import { CareerTimelineClient } from "@/components/career/CareerTimelineClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { CareerTimelineItem } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/career", {
    title: "Career Journey",
    description:
      "Interactive 13+ year career timeline of Nitesh Malviya — milestones, turning points, and learnings.",
  });
}

export default async function CareerPage() {
  const entries = await serverFetchApi<CareerTimelineItem[]>("/career", []);
  return <CareerTimelineClient entries={entries} />;
}
