import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/MotionPrimitives";
import { serverFetchApi } from "@/lib/api";
import type { WebsiteSettings } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Nitesh Malviya's personal branding platform.",
};

export default async function PrivacyPage() {
  const settings = await serverFetchApi<WebsiteSettings | null>("/settings", null);

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Legal" title="Privacy Policy" />
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-8 md:p-10 text-sm sm:text-base text-[#334155] leading-relaxed whitespace-pre-line">
          {settings?.privacyPolicyContent ||
            "Contact enquiries and newsletter email addresses submitted on this website are used solely to respond to your messages or share requested updates."}
        </div>
      </div>
    </div>
  );
}
