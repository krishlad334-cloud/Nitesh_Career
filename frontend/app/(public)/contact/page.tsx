import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo";
import type { Profile } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/contact", {
    title: "Contact & Let's Connect",
    description:
      "Send a professional enquiry or connect directly with Nitesh Malviya.",
  });
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const [profile, sp] = await Promise.all([
    serverFetchApi<Profile | null>("/profile", null),
    searchParams,
  ]);
  return <ContactClient profile={profile} initialEnquiryType={sp.type} />;
}
