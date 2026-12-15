import type { Metadata } from "next";
import { TestimonialsClient } from "@/components/testimonials/TestimonialsClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { TestimonialItem } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/testimonials", {
    title: "Testimonials",
    description:
      "Verified recommendations and feedback from colleagues, clients, and business partners.",
  });
}

export default async function TestimonialsPage() {
  const items = await serverFetchApi<TestimonialItem[]>("/testimonials", []);
  return <TestimonialsClient items={items} />;
}
