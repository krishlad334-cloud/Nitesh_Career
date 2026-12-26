import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, 'Current password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
});

export const updateAccountSchema = z.object({
  name: z.string().min(2, 'Name is required').max(120),
  email: z.string().email('Valid email is required'),
});

export const profileSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  designation: z.string().min(2, 'Designation is required'),
  tagline: z.string().optional().default(''),
  shortIntroduction: z.string().optional().default(''),
  experienceYears: z.string().optional().default(''),
  profilePhotoUrl: z.string().optional().default(''),
  email: z.string().optional().default(''),
  phone: z.string().optional().default(''),
  officeAddress: z.string().optional().default(''),
  location: z.string().optional().default(''),
  linkedInUrl: z.string().optional().default(''),
  socialLinks: z
    .array(
      z.object({
        platform: z.string().min(1),
        label: z.string().min(1),
        url: z.string().min(1),
        isVisible: z.boolean().default(true),
      })
    )
    .optional(),
  verifiedStats: z
    .array(
      z.object({
        label: z.string().min(1),
        value: z.string().min(1),
        helperText: z.string().optional().default(''),
      })
    )
    .optional(),
  introTags: z.array(z.string().trim().min(1)).optional(),
});

export const homePageSchema = z.object({
  heroHeadline: z.string().min(2),
  heroSubheadline: z.string().min(2),
  heroPrimaryCtaLabel: z.string().min(1),
  heroSecondaryCtaLabel: z.string().min(1),
  heroResumeCtaLabel: z.string().min(1),
  introSectionTitle: z.string().min(1),
  introSectionDescription: z.string().optional().default(''),
  aboutPreviewTitle: z.string().min(1),
  aboutPreviewSummary: z.string().optional().default(''),
  philosophyQuote: z.string().optional().default(''),
  philosophyAttribution: z.string().optional().default(''),
  contactCtaTitle: z.string().min(1),
  contactCtaDescription: z.string().optional().default(''),
  contactCtaButtonLabel: z.string().min(1),
  showExperienceStats: z.boolean().default(true),
  showProjectsPreview: z.boolean().default(true),
});

export const aboutSchema = z.object({
  headline: z.string().min(2),
  professionalIntroduction: z.string().optional().default(''),
  personalBackground: z.string().optional().default(''),
  careerStartingPoint: z.string().optional().default(''),
  interestInAccounting: z.string().optional().default(''),
  professionalDevelopment: z.string().optional().default(''),
  workPhilosophy: z.string().optional().default(''),
  personalValues: z.string().optional().default(''),
  professionalEthics: z.string().optional().default(''),
  leadershipApproach: z.string().optional().default(''),
  continuousLearning: z.string().optional().default(''),
  futureGoals: z.string().optional().default(''),
  profileImageUrl: z.string().optional().default(''),
  highlightedQuotes: z.array(z.string()).optional().default([]),
  contentBlocks: z
    .array(
      z.object({
        heading: z.string().min(1),
        body: z.string().min(1),
        imageUrl: z.string().optional().default(''),
      })
    )
    .optional()
    .default([]),
  importantMilestones: z
    .array(
      z.object({
        year: z.string().min(1),
        title: z.string().min(1),
        summary: z.string().min(1),
      })
    )
    .optional()
    .default([]),
});

export const careerTimelineSchema = z.object({
  title: z.string().min(2),
  year: z.string().min(2),
  startDate: z.string().min(1),
  endDate: z.string().optional().default(''),
  organization: z.string().optional().default(''),
  designation: z.string().optional().default(''),
  location: z.string().optional().default(''),
  careerStage: z.enum([
    'Career Beginning',
    'First Professional Opportunity',
    'Learning and Development',
    'Career Growth',
    'Professional Transitions',
    'Business Experiences',
    'Important Turning Points',
    'Major Achievements',
    'Current Professional Stage',
  ]),
  description: z.string().min(2),
  responsibilities: z.array(z.string()).optional().default([]),
  majorLearnings: z.array(z.string()).optional().default([]),
  importantDecisions: z.array(z.string()).optional().default([]),
  achievements: z.array(z.string()).optional().default([]),
  images: z.array(z.string()).optional().default([]),
  documents: z
    .array(z.object({ label: z.string().min(1), url: z.string().min(1) }))
    .optional()
    .default([]),
  isMilestone: z.boolean().optional().default(false),
  order: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

export const educationSchema = z.object({
  qualificationName: z.string().min(2),
  category: z.enum([
    'School Education',
    'Higher Secondary Education',
    'Graduation',
    'Post Graduation',
    'Chartered Accountancy Qualification',
    'Professional Accounting Courses',
    'Other Certifications',
    'Workshops and Training',
  ]),
  institutionName: z.string().min(2),
  boardOrUniversity: z.string().optional().default(''),
  fieldOfStudy: z.string().optional().default(''),
  startYear: z.string().optional().default(''),
  completionYear: z.string().optional().default(''),
  description: z.string().optional().default(''),
  gradeOrResult: z.string().optional().default(''),
  certificateImageUrl: z.string().optional().default(''),
  certificatePdfUrl: z.string().optional().default(''),
  order: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

export const skillSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  description: z.string().optional().default(''),
  experienceDuration: z.string().optional().default(''),
  proficiencyLevel: z.string().optional().default(''),
  relatedProjects: z.array(z.string()).optional().default([]),
  order: z.coerce.number().int().optional().default(0),
  isVisible: z.boolean().optional().default(true),
});

export const experienceSchema = z.object({
  companyName: z.string().min(2),
  companyLogoUrl: z.string().optional().default(''),
  designation: z.string().min(2),
  employmentType: z.string().optional().default('Full-Time'),
  workLocation: z.string().optional().default(''),
  startDate: z.string().min(1),
  endDate: z.string().optional().default(''),
  isCurrent: z.boolean().optional().default(false),
  companyDescription: z.string().optional().default(''),
  responsibilities: z.array(z.string()).optional().default([]),
  skillsUsed: z.array(z.string()).optional().default([]),
  majorContributions: z.array(z.string()).optional().default([]),
  projectsHandled: z.array(z.string()).optional().default([]),
  achievements: z.array(z.string()).optional().default([]),
  order: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

export const achievementSchema = z.object({
  title: z.string().min(2),
  category: z.enum([
    'Career Achievements',
    'Business Achievements',
    'Professional Awards',
    'Important Projects',
    'Recognition',
    'Major Contributions',
    'Certifications',
    'Important Milestones',
  ]),
  dateOrYear: z.string().min(1),
  description: z.string().min(2),
  relatedOrganization: z.string().optional().default(''),
  imageUrl: z.string().optional().default(''),
  documentUrl: z.string().optional().default(''),
  isFeatured: z.boolean().optional().default(false),
  order: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

export const blogCategorySchema = z.object({
  name: z.string().min(2),
  slug: z.string().optional(),
  description: z.string().optional().default(''),
});

export const blogSchema = z.object({
  title: z.string().min(3),
  subtitle: z.string().optional().default(''),
  slug: z.string().optional(),
  featuredImage: z.string().optional().default(''),
  featuredImageAlt: z.string().optional().default(''),
  contentJson: z.record(z.any()),
  excerpt: z.string().optional().default(''),
  category: z.string().min(1, 'Category is required'),
  tags: z.array(z.string()).optional().default([]),
  authorName: z.string().optional().default('Nitesh Malviya'),
  seoTitle: z.string().optional().default(''),
  seoDescription: z.string().optional().default(''),
  canonicalUrl: z.string().optional().default(''),
  status: z.enum(['draft', 'published', 'scheduled']).default('draft'),
  scheduledAt: z.string().nullable().optional(),
  isFeatured: z.boolean().optional().default(false),
});

export const lifeLessonSchema = z.object({
  title: z.string().min(2),
  dateOrYear: z.string().optional().default(''),
  category: z.string().min(2),
  shortIntroduction: z.string().min(2),
  fullStory: z.string().min(2),
  importantLesson: z.string().min(2),
  imageUrl: z.string().optional().default(''),
  featuredQuote: z.string().optional().default(''),
  order: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

export const testimonialSchema = z.object({
  personName: z.string().min(2),
  designation: z.string().min(2),
  companyName: z.string().optional().default(''),
  photoUrl: z.string().optional().default(''),
  content: z.string().min(5),
  linkedInUrl: z.string().optional().default(''),
  date: z.string().optional().default(''),
  isFeatured: z.boolean().optional().default(false),
  isApproved: z.boolean().optional().default(false),
  order: z.coerce.number().int().optional().default(0),
});

export const contactCreateSchema = z.object({
  fullName: z.string().min(2, 'Full name is required').max(120),
  email: z.string().email('Valid email address is required'),
  phone: z.string().max(40).optional().default(''),
  subject: z.string().min(2, 'Subject is required').max(200),
  enquiryType: z.string().min(2).max(80).default('General Enquiry'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
  website: z.string().optional(), // honeypot field for spam protection
});

export const contactUpdateSchema = z.object({
  isRead: z.boolean().optional(),
  isImportant: z.boolean().optional(),
  isArchived: z.boolean().optional(),
});

export const projectSchema = z.object({
  title: z.string().min(2),
  category: z.string().min(2),
  description: z.string().min(2),
  organizationOrClient: z.string().optional().default(''),
  problemStatement: z.string().optional().default(''),
  approach: z.string().optional().default(''),
  solution: z.string().optional().default(''),
  responsibilities: z.array(z.string()).optional().default([]),
  results: z.array(z.string()).optional().default([]),
  images: z.array(z.string()).optional().default([]),
  documents: z
    .array(z.object({ label: z.string().min(1), url: z.string().min(1) }))
    .optional()
    .default([]),
  isFeatured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  order: z.coerce.number().int().optional().default(0),
});

export const resumeSchema = z.object({
  title: z.string().min(2),
  fileUrl: z.string().optional().default(''),
  publicId: z.string().optional().default(''),
  fileName: z.string().optional().default('Nitesh-Malviya-Resume.pdf'),
  summary: z.string().optional().default(''),
  updatedDateLabel: z.string().optional().default(''),
  isVisible: z.boolean().optional().default(true),
  useGeneratedFallback: z.boolean().optional().default(true),
  storageProvider: z.enum(['cloudinary', 'local', 'external']).optional(),
});

export const newsletterSubscribeSchema = z.object({
  email: z.string().email('Please provide a valid email address'),
});

export const websiteSettingsSchema = z.object({
  siteName: z.string().min(1),
  siteTagline: z.string().optional().default(''),
  logoUrl: z.string().optional().default(''),
  stickyNavbar: z.boolean().default(true),
  showProjectsNav: z.boolean().default(true),
  footerBio: z.string().optional().default(''),
  footerQuickLinks: z
    .array(
      z.object({
        label: z.string().min(1),
        href: z.string().min(1),
        isVisible: z.boolean().default(true),
      })
    )
    .optional()
    .default([]),
  copyrightText: z.string().optional().default('All rights reserved.'),
  privacyPolicyContent: z.string().optional().default(''),
  termsContent: z.string().optional().default(''),
  newsletterEnabled: z.boolean().default(true),
  emailServiceConfigured: z.boolean().default(false),
});

export const seoSettingsSchema = z.object({
  globalTitle: z.string().min(2),
  globalDescription: z.string().min(2),
  globalKeywords: z.array(z.string()).optional().default([]),
  ogImageUrl: z.string().optional().default(''),
  twitterHandle: z.string().optional().default(''),
  pageOverrides: z
    .array(
      z.object({
        route: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
        ogImageUrl: z.string().optional().default(''),
        canonicalUrl: z.string().optional().default(''),
        noIndex: z.boolean().optional().default(false),
      })
    )
    .optional()
    .default([]),
});
