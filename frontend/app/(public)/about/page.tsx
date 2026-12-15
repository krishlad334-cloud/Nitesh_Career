import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { AboutContent, Profile } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/about", {
    title: "About Me",
    description:
      "Learn about Nitesh Malviya's personal background, accounting philosophy, values, and leadership approach.",
  });
}

export default async function AboutPage() {
  const [about, profile] = await Promise.all([
    serverFetchApi<AboutContent | null>("/about", null),
    serverFetchApi<Profile | null>("/profile", null),
  ]);
  return <AboutClient about={about} profile={profile} />;
}
