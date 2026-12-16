import { Router } from 'express';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import { ZodSchema } from 'zod';
import { ROLES } from '../constants';
import { getDashboardAnalytics } from '../controllers/analytics.controller';
import {
  changePassword,
  getMe,
  login,
  logout,
  updateAccount,
} from '../controllers/auth.controller';
import {
  createBlog,
  createBlogCategory,
  deleteBlog,
  deleteBlogCategory,
  getBlogBySlugOrId,
  listBlogCategories,
  listBlogs,
  updateBlog,
  updateBlogCategory,
} from '../controllers/blog.controller';
import {
  deleteContactMessage,
  getContactMessageById,
  listContactMessages,
  submitContactMessage,
  updateContactMessage,
} from '../controllers/contact.controller';
import { createCrudController } from '../controllers/crudFactory.controller';
import { deleteMedia, listMedia, uploadMedia } from '../controllers/media.controller';
import {
  deleteSubscriber,
  listSubscribers,
  subscribeNewsletter,
  unsubscribeNewsletter,
} from '../controllers/newsletter.controller';
import { deleteResume, getResume, upsertResume } from '../controllers/resume.controller';
import {
  aboutHandlers,
  homeHandlers,
  profileHandlers,
  seoHandlers,
  settingsHandlers,
} from '../controllers/singleton.controller';
import {
  authenticateAdmin,
  optionalAuthenticateAdmin,
  requireRoles,
} from '../middleware/auth.middleware';
import { uploadMiddleware } from '../middleware/upload.middleware';
import { validateBody } from '../middleware/validate.middleware';
import { Achievement } from '../models/Achievement';
import { CareerTimeline } from '../models/CareerTimeline';
import { Education } from '../models/Education';
import { Experience } from '../models/Experience';
import { LifeLesson } from '../models/LifeLesson';
import { Project } from '../models/Project';
import { Skill } from '../models/Skill';
import { Testimonial } from '../models/Testimonial';
import {
  aboutSchema,
  achievementSchema,
  blogCategorySchema,
  blogSchema,
  careerTimelineSchema,
  changePasswordSchema,
  contactCreateSchema,
  contactUpdateSchema,
  educationSchema,
  experienceSchema,
  homePageSchema,
  lifeLessonSchema,
  loginSchema,
  newsletterSubscribeSchema,
  profileSchema,
  projectSchema,
  resumeSchema,
  seoSettingsSchema,
  skillSchema,
  testimonialSchema,
  updateAccountSchema,
  websiteSettingsSchema,
} from '../validators';

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  message: { success: false, message: 'Too many authentication attempts. Please try again later.' },
});

const publicSubmissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: 'Too many requests submitted. Please try again later.' },
});

const adminOnly = [authenticateAdmin, requireRoles(ROLES.SUPER_ADMIN, ROLES.ADMIN)];

function buildCrudRouter<T>(
  controller: ReturnType<typeof createCrudController<T>>,
  schema: ZodSchema
): Router {
  const sub = Router();
  sub.get('/', optionalAuthenticateAdmin, controller.list);
  sub.get('/:id', optionalAuthenticateAdmin, controller.getById);
  sub.post('/', ...adminOnly, validateBody(schema), controller.create);
  sub.put('/:id', ...adminOnly, validateBody(schema), controller.update);
  sub.delete('/:id', ...adminOnly, controller.remove);
  return sub;
}

// Health Check
router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// Authentication
router.post('/auth/login', authLimiter, validateBody(loginSchema), login);
router.post('/auth/logout', optionalAuthenticateAdmin, logout);
router.get('/auth/me', ...adminOnly, getMe);
router.post('/auth/change-password', ...adminOnly, validateBody(changePasswordSchema), changePassword);
router.put('/auth/account', ...adminOnly, validateBody(updateAccountSchema), updateAccount);

// Singleton Modules
router.get('/profile', profileHandlers.getSingleton);
router.put('/profile', ...adminOnly, validateBody(profileSchema), profileHandlers.updateSingleton);

router.get('/home', homeHandlers.getSingleton);
router.put('/home', ...adminOnly, validateBody(homePageSchema), homeHandlers.updateSingleton);

router.get('/about', aboutHandlers.getSingleton);
router.put('/about', ...adminOnly, validateBody(aboutSchema), aboutHandlers.updateSingleton);

router.get('/settings', settingsHandlers.getSingleton);
router.put('/settings', ...adminOnly, validateBody(websiteSettingsSchema), settingsHandlers.updateSingleton);

router.get('/seo', seoHandlers.getSingleton);
router.put('/seo', ...adminOnly, validateBody(seoSettingsSchema), seoHandlers.updateSingleton);

// Dynamic Collections
router.use(
  '/career',
  buildCrudRouter(
    createCrudController(CareerTimeline, {
      moduleName: 'CareerTimeline',
      searchFields: ['title', 'organization', 'designation', 'description', 'year'],
      filterFields: ['careerStage', 'year'],
      defaultSort: { order: 1, year: 1 },
    }),
    careerTimelineSchema
  )
);

router.use(
  '/education',
  buildCrudRouter(
    createCrudController(Education, {
      moduleName: 'Education',
      searchFields: ['qualificationName', 'institutionName', 'boardOrUniversity', 'fieldOfStudy'],
      filterFields: ['category'],
      defaultSort: { order: 1, completionYear: -1 },
    }),
    educationSchema
  )
);

router.use(
  '/skills',
  buildCrudRouter(
    createCrudController(Skill, {
      moduleName: 'Skill',
      visibilityField: 'isVisible',
      searchFields: ['name', 'category', 'description'],
      filterFields: ['category'],
      defaultSort: { order: 1, name: 1 },
    }),
    skillSchema
  )
);

router.use(
  '/experience',
  buildCrudRouter(
    createCrudController(Experience, {
      moduleName: 'Experience',
      searchFields: ['companyName', 'designation', 'workLocation', 'companyDescription'],
      filterFields: ['employmentType'],
      defaultSort: { order: 1, createdAt: -1 },
    }),
    experienceSchema
  )
);

router.use(
  '/achievements',
  buildCrudRouter(
    createCrudController(Achievement, {
      moduleName: 'Achievement',
      searchFields: ['title', 'description', 'relatedOrganization', 'dateOrYear'],
      filterFields: ['category'],
      defaultSort: { order: 1, createdAt: -1 },
    }),
    achievementSchema
  )
);

router.use(
  '/life-lessons',
  buildCrudRouter(
    createCrudController(LifeLesson, {
      moduleName: 'LifeLesson',
      searchFields: ['title', 'shortIntroduction', 'fullStory', 'importantLesson', 'category'],
      filterFields: ['category'],
      defaultSort: { order: 1, createdAt: -1 },
    }),
    lifeLessonSchema
  )
);

router.use(
  '/testimonials',
  buildCrudRouter(
    createCrudController(Testimonial, {
      moduleName: 'Testimonial',
      visibilityField: 'isApproved',
      searchFields: ['personName', 'designation', 'companyName', 'content'],
      filterFields: [],
      defaultSort: { order: 1, createdAt: -1 },
    }),
    testimonialSchema
  )
);

router.use(
  '/projects',
  buildCrudRouter(
    createCrudController(Project, {
      moduleName: 'Project',
      searchFields: ['title', 'category', 'description', 'problemStatement', 'solution'],
      filterFields: ['category'],
      defaultSort: { order: 1, createdAt: -1 },
    }),
    projectSchema
  )
);

// Blogs & Categories
router.get('/blog-categories', listBlogCategories);
router.post('/blog-categories', ...adminOnly, validateBody(blogCategorySchema), createBlogCategory);
router.put('/blog-categories/:id', ...adminOnly, validateBody(blogCategorySchema), updateBlogCategory);
router.delete('/blog-categories/:id', ...adminOnly, deleteBlogCategory);

router.get('/blogs', optionalAuthenticateAdmin, listBlogs);
router.get('/blogs/:slug', optionalAuthenticateAdmin, getBlogBySlugOrId);
router.post('/blogs', ...adminOnly, validateBody(blogSchema), createBlog);
router.put('/blogs/:id', ...adminOnly, validateBody(blogSchema), updateBlog);
router.delete('/blogs/:id', ...adminOnly, deleteBlog);

// Contact Enquiries
router.post('/contact', publicSubmissionLimiter, validateBody(contactCreateSchema), submitContactMessage);
router.get('/contact', ...adminOnly, listContactMessages);
router.get('/contact/:id', ...adminOnly, getContactMessageById);
router.put('/contact/:id', ...adminOnly, validateBody(contactUpdateSchema), updateContactMessage);
router.delete('/contact/:id', ...adminOnly, deleteContactMessage);

// Media Library
router.post('/media/upload', ...adminOnly, uploadMiddleware.single('file'), uploadMedia);
router.get('/media', ...adminOnly, listMedia);
router.delete('/media/:id', ...adminOnly, deleteMedia);

// Resume Management
router.get('/resume', optionalAuthenticateAdmin, getResume);
router.post('/resume', ...adminOnly, validateBody(resumeSchema), upsertResume);
router.put('/resume', ...adminOnly, validateBody(resumeSchema), upsertResume);
router.delete('/resume', ...adminOnly, deleteResume);

// Newsletter
router.post(
  '/newsletter/subscribe',
  publicSubmissionLimiter,
  validateBody(newsletterSubscribeSchema),
  subscribeNewsletter
);
router.post(
  '/newsletter/unsubscribe',
  publicSubmissionLimiter,
  validateBody(newsletterSubscribeSchema),
  unsubscribeNewsletter
);
router.get('/newsletter/subscribers', ...adminOnly, listSubscribers);
router.delete('/newsletter/subscribers/:id', ...adminOnly, deleteSubscriber);

// Admin Analytics
router.get('/admin/analytics', ...adminOnly, getDashboardAnalytics);

export default router;
