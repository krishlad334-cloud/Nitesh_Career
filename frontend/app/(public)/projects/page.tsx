import type { Metadata } from "next";
import { ProjectsClient } from "@/components/shared/ProjectsClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { ProjectItem } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/projects", {
    title: "Projects & Case Studies",
    description:
      "Selected accounting systems, financial reporting, and compliance case studies.",
  });
}

export default async function ProjectsPage() {
  const projects = await serverFetchApi<ProjectItem[]>("/projects", []);
  return <ProjectsClient projects={projects} />;
}
