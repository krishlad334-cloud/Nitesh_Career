import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";
import { serverFetchApi } from "@/lib/api";
import { buildPageMetadata, buildPersonJsonLd } from "@/lib/seo";
import type {
  AboutContent,
  AchievementItem,
  BlogPost,
  CareerTimelineItem,
  EducationItem,
  ExperienceItem,
  HomePageContent,
  Profile,
  ResumeData,
  SkillItem,
  TestimonialItem,
} from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/", {
    title: "Nitesh Malviya | Accounting & Finance Professional",
    description:
      "Experience Builds Knowledge. Knowledge Builds Better Decisions. Portfolio of Nitesh Malviya (~13+ years in accounting and finance).",
  });
}

export default async function HomePage() {
  const [
    profile,
    home,
    about,
    skills,
    career,
    educations,
    achievements,
    experiences,
    blogs,
    testimonials,
    resume,
  ] = await Promise.all([
    serverFetchApi<Profile | null>("/profile", null),
    serverFetchApi<HomePageContent | null>("/home", null),
    serverFetchApi<AboutContent | null>("/about", null),
    serverFetchApi<SkillItem[]>("/skills", []),
    serverFetchApi<CareerTimelineItem[]>("/career", []),
    serverFetchApi<EducationItem[]>("/education", []),
    serverFetchApi<AchievementItem[]>("/achievements", []),
    serverFetchApi<ExperienceItem[]>("/experience", []),
    serverFetchApi<BlogPost[]>("/blogs?limit=3", []),
    serverFetchApi<TestimonialItem[]>("/testimonials", []),
    serverFetchApi<ResumeData | null>("/resume", null),
  ]);

  const personSchema = buildPersonJsonLd(profile);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <HomeClient
        profile={profile}
        home={home}
        about={about}
        skills={skills}
        career={career}
        educations={educations}
        achievements={achievements}
        experiences={experiences}
        blogs={blogs}
        testimonials={testimonials}
        resume={resume}
      />
    </>
  );
}
