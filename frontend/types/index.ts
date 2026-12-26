export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    unreadCount?: number;
    activeCount?: number;
  };
}

export interface AdminUser {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin';
  lastLoginAt?: string;
  createdAt?: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  url: string;
  isVisible: boolean;
}

export interface VerifiedStat {
  label: string;
  value: string;
  helperText?: string;
}

export interface Profile {
  _id?: string;
  fullName: string;
  designation: string;
  tagline: string;
  shortIntroduction: string;
  experienceYears: string;
  profilePhotoUrl: string;
  email: string;
  phone: string;
  officeAddress: string;
  location: string;
  linkedInUrl: string;
  socialLinks: SocialLink[];
  verifiedStats: VerifiedStat[];
  introTags?: string[];
}

export interface HomePageContent {
  _id?: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCtaLabel: string;
  heroSecondaryCtaLabel: string;
  heroResumeCtaLabel: string;
  introSectionTitle: string;
  introSectionDescription: string;
  aboutPreviewTitle: string;
  aboutPreviewSummary: string;
  philosophyQuote: string;
  philosophyAttribution: string;
  contactCtaTitle: string;
  contactCtaDescription: string;
  contactCtaButtonLabel: string;
  showExperienceStats: boolean;
  showProjectsPreview: boolean;
}

export interface AboutContent {
  _id?: string;
  headline: string;
  professionalIntroduction: string;
  personalBackground: string;
  careerStartingPoint: string;
  interestInAccounting: string;
  professionalDevelopment: string;
  workPhilosophy: string;
  personalValues: string;
  professionalEthics: string;
  leadershipApproach: string;
  continuousLearning: string;
  futureGoals: string;
  profileImageUrl: string;
  highlightedQuotes: string[];
  contentBlocks: { heading: string; body: string; imageUrl?: string }[];
  importantMilestones: { year: string; title: string; summary: string }[];
}

export interface CareerTimelineItem {
  _id: string;
  title: string;
  year: string;
  startDate: string;
  endDate?: string;
  organization: string;
  designation: string;
  location: string;
  careerStage: string;
  description: string;
  responsibilities: string[];
  majorLearnings: string[];
  importantDecisions: string[];
  achievements: string[];
  images: string[];
  documents: { label: string; url: string }[];
  isMilestone: boolean;
  order: number;
  isPublished: boolean;
}

export interface EducationItem {
  _id: string;
  qualificationName: string;
  category: string;
  institutionName: string;
  boardOrUniversity: string;
  fieldOfStudy: string;
  startYear: string;
  completionYear: string;
  description: string;
  gradeOrResult?: string;
  certificateImageUrl?: string;
  certificatePdfUrl?: string;
  order: number;
  isPublished: boolean;
}

export interface SkillItem {
  _id: string;
  name: string;
  category: string;
  description: string;
  experienceDuration?: string;
  proficiencyLevel?: string;
  relatedProjects: string[];
  order: number;
  isVisible: boolean;
}

export interface ExperienceItem {
  _id: string;
  companyName: string;
  companyLogoUrl?: string;
  designation: string;
  employmentType: string;
  workLocation: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  companyDescription: string;
  responsibilities: string[];
  skillsUsed: string[];
  majorContributions: string[];
  projectsHandled: string[];
  achievements: string[];
  order: number;
  isPublished: boolean;
}

export interface AchievementItem {
  _id: string;
  title: string;
  category: string;
  dateOrYear: string;
  description: string;
  relatedOrganization?: string;
  imageUrl?: string;
  documentUrl?: string;
  isFeatured: boolean;
  order: number;
  isPublished: boolean;
}

export interface BlogCategory {
  _id: string;
  name: string;
  slug: string;
  description: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  subtitle?: string;
  slug: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  contentJson: Record<string, unknown>;
  excerpt: string;
  category: BlogCategory | string;
  tags: string[];
  authorName: string;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  status: 'draft' | 'published' | 'scheduled';
  scheduledAt?: string | null;
  publishedAt?: string | null;
  isFeatured: boolean;
  readingTimeMinutes: number;
  viewsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface LifeLessonItem {
  _id: string;
  title: string;
  dateOrYear: string;
  category: string;
  shortIntroduction: string;
  fullStory: string;
  importantLesson: string;
  imageUrl?: string;
  featuredQuote?: string;
  order: number;
  isPublished: boolean;
}

export interface TestimonialItem {
  _id: string;
  personName: string;
  designation: string;
  companyName: string;
  photoUrl?: string;
  content: string;
  linkedInUrl?: string;
  date?: string;
  isFeatured: boolean;
  isApproved: boolean;
  order: number;
}

export interface ContactMessageItem {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  enquiryType: string;
  message: string;
  isRead: boolean;
  isImportant: boolean;
  isArchived: boolean;
  createdAt: string;
}

export interface ProjectItem {
  _id: string;
  title: string;
  category: string;
  description: string;
  organizationOrClient?: string;
  problemStatement: string;
  approach: string;
  solution: string;
  responsibilities: string[];
  results: string[];
  images: string[];
  documents: { label: string; url: string }[];
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
}

export interface MediaItem {
  _id: string;
  filename: string;
  url: string;
  publicId: string;
  resourceType: 'image' | 'raw' | 'auto';
  mimeType: string;
  sizeBytes: number;
  folder: string;
  category: string;
  altText: string;
  storageProvider: 'cloudinary' | 'local';
  createdAt: string;
}

export interface ResumeData {
  _id?: string;
  title: string;
  fileUrl: string;
  publicId?: string;
  fileName: string;
  summary: string;
  updatedDateLabel: string;
  isVisible: boolean;
  useGeneratedFallback: boolean;
}

export interface NewsletterSubscriberItem {
  _id: string;
  email: string;
  status: 'subscribed' | 'unsubscribed';
  subscribedAt: string;
  unsubscribedAt?: string | null;
}

export interface WebsiteSettings {
  _id?: string;
  siteName: string;
  siteTagline: string;
  logoUrl: string;
  stickyNavbar: boolean;
  showProjectsNav: boolean;
  footerBio: string;
  footerQuickLinks: { label: string; href: string; isVisible: boolean }[];
  copyrightText: string;
  privacyPolicyContent: string;
  termsContent: string;
  newsletterEnabled: boolean;
  emailServiceConfigured: boolean;
}

export interface SEOSettings {
  _id?: string;
  globalTitle: string;
  globalDescription: string;
  globalKeywords: string[];
  ogImageUrl: string;
  twitterHandle: string;
  pageOverrides: {
    route: string;
    title: string;
    description: string;
    ogImageUrl?: string;
    canonicalUrl?: string;
    noIndex?: boolean;
  }[];
}

export interface DashboardAnalytics {
  counts: {
    publishedBlogs: number;
    draftBlogs: number;
    scheduledBlogs: number;
    careerEntries: number;
    educationRecords: number;
    skillsCount: number;
    experienceRecords: number;
    achievementsCount: number;
    lifeLessonsCount: number;
    testimonialsCount: number;
    approvedTestimonials: number;
    totalMessages: number;
    unreadMessages: number;
    projectsCount: number;
    newsletterSubscribers: number;
  };
  contentDistribution: { module: string; count: number }[];
  recentActivities: {
    _id: string;
    action: string;
    module: string;
    summary: string;
    createdAt: string;
  }[];
  recentEnquiries: ContactMessageItem[];
  latestPublishedBlogs: BlogPost[];
}
