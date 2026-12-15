import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { Achievement } from '../models/Achievement';
import { ActivityLog } from '../models/ActivityLog';
import { Blog } from '../models/Blog';
import { CareerTimeline } from '../models/CareerTimeline';
import { ContactMessage } from '../models/ContactMessage';
import { Education } from '../models/Education';
import { Experience } from '../models/Experience';
import { LifeLesson } from '../models/LifeLesson';
import { NewsletterSubscriber } from '../models/NewsletterSubscriber';
import { Project } from '../models/Project';
import { Skill } from '../models/Skill';
import { Testimonial } from '../models/Testimonial';
import { sendResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const getDashboardAnalytics = asyncHandler(
  async (_req: AuthenticatedRequest, res: Response) => {
    const [
      publishedBlogs,
      draftBlogs,
      scheduledBlogs,
      careerEntries,
      educationRecords,
      skillsCount,
      experienceRecords,
      achievementsCount,
      lifeLessonsCount,
      testimonialsCount,
      approvedTestimonials,
      totalMessages,
      unreadMessages,
      projectsCount,
      newsletterSubscribers,
      recentActivities,
      recentEnquiries,
      latestPublishedBlogs,
    ] = await Promise.all([
      Blog.countDocuments({ status: 'published' }),
      Blog.countDocuments({ status: 'draft' }),
      Blog.countDocuments({ status: 'scheduled' }),
      CareerTimeline.countDocuments(),
      Education.countDocuments(),
      Skill.countDocuments(),
      Experience.countDocuments(),
      Achievement.countDocuments(),
      LifeLesson.countDocuments(),
      Testimonial.countDocuments(),
      Testimonial.countDocuments({ isApproved: true }),
      ContactMessage.countDocuments(),
      ContactMessage.countDocuments({ isRead: false, isArchived: false }),
      Project.countDocuments(),
      NewsletterSubscriber.countDocuments({ status: 'subscribed' }),
      ActivityLog.find().sort({ createdAt: -1 }).limit(8),
      ContactMessage.find().sort({ createdAt: -1 }).limit(5),
      Blog.find({ status: 'published' })
        .populate('category', 'name slug')
        .sort({ publishedAt: -1 })
        .limit(5),
    ]);

    const contentDistribution = [
      { module: 'Blogs', count: publishedBlogs + draftBlogs + scheduledBlogs },
      { module: 'Career', count: careerEntries },
      { module: 'Education', count: educationRecords },
      { module: 'Skills', count: skillsCount },
      { module: 'Experience', count: experienceRecords },
      { module: 'Achievements', count: achievementsCount },
      { module: 'Life Lessons', count: lifeLessonsCount },
      { module: 'Testimonials', count: testimonialsCount },
      { module: 'Projects', count: projectsCount },
    ];

    return sendResponse(res, {
      data: {
        counts: {
          publishedBlogs,
          draftBlogs,
          scheduledBlogs,
          careerEntries,
          educationRecords,
          skillsCount,
          experienceRecords,
          achievementsCount,
          lifeLessonsCount,
          testimonialsCount,
          approvedTestimonials,
          totalMessages,
          unreadMessages,
          projectsCount,
          newsletterSubscribers,
        },
        contentDistribution,
        recentActivities,
        recentEnquiries,
        latestPublishedBlogs,
      },
    });
  }
);
