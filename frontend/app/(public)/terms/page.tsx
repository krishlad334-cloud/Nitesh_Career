import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/MotionPrimitives";
import { serverFetchApi } from "@/lib/api";
import type { WebsiteSettings } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for Nitesh Malviya's personal branding platform.",
};

export default async function TermsPage() {
  const settings = await serverFetchApi<WebsiteSettings | null>("/settings", null);

  return (
    <div className="py-8 sm:py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Legal" title="Terms & Conditions" />
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-8 md:p-10 text-sm sm:text-base text-[#334155] leading-relaxed whitespace-pre-line">
          {settings?.termsContent ||
            "All articles, insights, and portfolio materials published on this website are provided for informational and professional branding purposes."}
        </div>
      </div>
    </div>
  );
}
