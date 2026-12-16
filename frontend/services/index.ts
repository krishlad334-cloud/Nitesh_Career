import { apiClient } from "@/lib/api";
import type {
  AboutContent,
  AchievementItem,
  AdminUser,
  ApiResponse,
  BlogCategory,
  BlogPost,
  CareerTimelineItem,
  ContactMessageItem,
  DashboardAnalytics,
  EducationItem,
  ExperienceItem,
  HomePageContent,
  LifeLessonItem,
  MediaItem,
  NewsletterSubscriberItem,
  Profile,
  ProjectItem,
  ResumeData,
  SEOSettings,
  SkillItem,
  TestimonialItem,
  WebsiteSettings,
} from "@/types";

export const authService = {
  login: (payload: { email: string; password: string }) =>
    apiClient.post<ApiResponse<{ token?: string; admin: AdminUser }>>(
      "/auth/login",
      payload
    ),
  logout: () => apiClient.post<ApiResponse<null>>("/auth/logout"),
  me: () => apiClient.get<ApiResponse<AdminUser>>("/auth/me"),
  changePassword: (payload: { currentPassword: string; newPassword: string }) =>
    apiClient.post<ApiResponse<null>>("/auth/change-password", payload),
  updateAccount: (payload: { name: string; email: string }) =>
    apiClient.put<ApiResponse<AdminUser>>("/auth/account", payload),
};

export const singletonService = {
  getProfile: () => apiClient.get<ApiResponse<Profile>>("/profile"),
  updateProfile: (payload: Partial<Profile>) =>
    apiClient.put<ApiResponse<Profile>>("/profile", payload),
  getHome: () => apiClient.get<ApiResponse<HomePageContent>>("/home"),
  updateHome: (payload: Partial<HomePageContent>) =>
    apiClient.put<ApiResponse<HomePageContent>>("/home", payload),
  getAbout: () => apiClient.get<ApiResponse<AboutContent>>("/about"),
  updateAbout: (payload: Partial<AboutContent>) =>
    apiClient.put<ApiResponse<AboutContent>>("/about", payload),
  getSettings: () => apiClient.get<ApiResponse<WebsiteSettings>>("/settings"),
  updateSettings: (payload: Partial<WebsiteSettings>) =>
    apiClient.put<ApiResponse<WebsiteSettings>>("/settings", payload),
  getSeo: () => apiClient.get<ApiResponse<SEOSettings>>("/seo"),
  updateSeo: (payload: Partial<SEOSettings>) =>
    apiClient.put<ApiResponse<SEOSettings>>("/seo", payload),
};

function makeResourceService<T>(basePath: string) {
  return {
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      apiClient.get<ApiResponse<T[]>>(basePath, { params }),
    getById: (id: string, params?: Record<string, string>) =>
      apiClient.get<ApiResponse<T>>(`${basePath}/${id}`, { params }),
    create: (payload: Partial<T>) =>
      apiClient.post<ApiResponse<T>>(basePath, payload),
    update: (id: string, payload: Partial<T>) =>
      apiClient.put<ApiResponse<T>>(`${basePath}/${id}`, payload),
    remove: (id: string) =>
      apiClient.delete<ApiResponse<null>>(`${basePath}/${id}`),
  };
}

export const careerService = makeResourceService<CareerTimelineItem>("/career");
export const educationService = makeResourceService<EducationItem>("/education");
export const skillService = makeResourceService<SkillItem>("/skills");
export const experienceService = makeResourceService<ExperienceItem>("/experience");
export const achievementService = makeResourceService<AchievementItem>("/achievements");
export const lifeLessonService = makeResourceService<LifeLessonItem>("/life-lessons");
export const testimonialService = makeResourceService<TestimonialItem>("/testimonials");
export const projectService = makeResourceService<ProjectItem>("/projects");

export const blogService = {
  list: (params?: Record<string, string | number | undefined>) =>
    apiClient.get<ApiResponse<BlogPost[]>>("/blogs", { params }),
  getBySlugOrId: (slugOrId: string, params?: Record<string, string>) =>
    apiClient.get<
      ApiResponse<{
        blog: BlogPost;
        related: BlogPost[];
        previous: Pick<BlogPost, "title" | "slug" | "publishedAt"> | null;
        next: Pick<BlogPost, "title" | "slug" | "publishedAt"> | null;
      }>
    >(`/blogs/${slugOrId}`, { params }),
  create: (payload: Partial<BlogPost>) =>
    apiClient.post<ApiResponse<BlogPost>>("/blogs", payload),
  update: (id: string, payload: Partial<BlogPost>) =>
    apiClient.put<ApiResponse<BlogPost>>(`/blogs/${id}`, payload),
  remove: (id: string) => apiClient.delete<ApiResponse<null>>(`/blogs/${id}`),
  listCategories: () =>
    apiClient.get<ApiResponse<BlogCategory[]>>("/blog-categories"),
  createCategory: (payload: Partial<BlogCategory>) =>
    apiClient.post<ApiResponse<BlogCategory>>("/blog-categories", payload),
  updateCategory: (id: string, payload: Partial<BlogCategory>) =>
    apiClient.put<ApiResponse<BlogCategory>>(`/blog-categories/${id}`, payload),
  deleteCategory: (id: string) =>
    apiClient.delete<ApiResponse<null>>(`/blog-categories/${id}`),
};

export const contactService = {
  submit: (payload: {
    fullName: string;
    email: string;
    phone?: string;
    subject: string;
    enquiryType: string;
    message: string;
    website?: string;
  }) => apiClient.post<ApiResponse<{ id: string }>>("/contact", payload),
  list: (params?: Record<string, string | number | undefined>) =>
    apiClient.get<ApiResponse<ContactMessageItem[]>>("/contact", { params }),
  getById: (id: string) =>
    apiClient.get<ApiResponse<ContactMessageItem>>(`/contact/${id}`),
  update: (
    id: string,
    payload: { isRead?: boolean; isImportant?: boolean; isArchived?: boolean }
  ) => apiClient.put<ApiResponse<ContactMessageItem>>(`/contact/${id}`, payload),
  remove: (id: string) => apiClient.delete<ApiResponse<null>>(`/contact/${id}`),
};

export const mediaService = {
  upload: (
    file: File,
    options?: { folder?: string; category?: string; altText?: string },
    onProgress?: (pct: number) => void
  ) => {
    const formData = new FormData();
    formData.append("file", file);
    if (options?.folder) formData.append("folder", options.folder);
    if (options?.category) formData.append("category", options.category);
    if (options?.altText) formData.append("altText", options.altText);

    return apiClient.post<ApiResponse<MediaItem>>("/media/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (evt) => {
        if (evt.total && onProgress) {
          onProgress(Math.round((evt.loaded * 100) / evt.total));
        }
      },
    });
  },
  list: (params?: Record<string, string | number | undefined>) =>
    apiClient.get<ApiResponse<MediaItem[]>>("/media", { params }),
  remove: (id: string) => apiClient.delete<ApiResponse<null>>(`/media/${id}`),
};

export const resumeService = {
  get: (params?: Record<string, string>) =>
    apiClient.get<ApiResponse<ResumeData | null>>("/resume", { params }),
  upsert: (payload: Partial<ResumeData>) =>
    apiClient.put<ApiResponse<ResumeData>>("/resume", payload),
  remove: () => apiClient.delete<ApiResponse<ResumeData>>("/resume"),
};

export const newsletterService = {
  subscribe: (email: string) =>
    apiClient.post<ApiResponse<NewsletterSubscriberItem>>(
      "/newsletter/subscribe",
      { email }
    ),
  unsubscribe: (email: string) =>
    apiClient.post<ApiResponse<null>>("/newsletter/unsubscribe", { email }),
  list: (params?: Record<string, string | number | undefined>) =>
    apiClient.get<ApiResponse<NewsletterSubscriberItem[]>>(
      "/newsletter/subscribers",
      { params }
    ),
  remove: (id: string) =>
    apiClient.delete<ApiResponse<null>>(`/newsletter/subscribers/${id}`),
};

export const analyticsService = {
  getDashboard: () =>
    apiClient.get<ApiResponse<DashboardAnalytics>>("/admin/analytics"),
};
