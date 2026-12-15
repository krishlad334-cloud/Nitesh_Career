import type { Metadata } from "next";
import { serverFetchApi } from "@/lib/api";
import type { Profile, SEOSettings } from "@/types";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function buildPageMetadata(
  route: string,
  defaults: { title: string; description: string }
): Promise<Metadata> {
  const seo = await serverFetchApi<SEOSettings | null>("/seo", null);
  const override = seo?.pageOverrides?.find((p) => p.route === route);

  const title = override?.title || defaults.title || seo?.globalTitle || "Nitesh Malviya";
  const description =
    override?.description ||
    defaults.description ||
    seo?.globalDescription ||
    "Accounting & Finance Professional";
  const ogImage = override?.ogImageUrl || seo?.ogImageUrl || "";
  const canonical = override?.canonicalUrl || `${SITE_URL}${route === "/" ? "" : route}`;

  return {
    title,
    description,
    keywords: seo?.globalKeywords,
    alternates: { canonical },
    robots: override?.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(seo?.twitterHandle ? { creator: seo.twitterHandle } : {}),
    },
  };
}

export function buildPersonJsonLd(profile: Profile | null) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile?.fullName || "Nitesh Malviya",
    jobTitle: profile?.designation || "Accounting & Finance Professional",
    description: profile?.shortIntroduction || "",
    url: SITE_URL,
    ...(profile?.email ? { email: profile.email } : {}),
    ...(profile?.linkedInUrl ? { sameAs: [profile.linkedInUrl] } : {}),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
