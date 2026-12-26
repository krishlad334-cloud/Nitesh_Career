import { Request, Response } from 'express';
import { Model } from 'mongoose';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { AboutContent } from '../models/AboutContent';
import { HomePageContent } from '../models/HomePageContent';
import { Profile } from '../models/Profile';
import { SEOSettings } from '../models/SEOSettings';
import { WebsiteSettings } from '../models/WebsiteSettings';
import { logAdminActivity } from '../services/activityLog.service';
import { sendResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

function createSingletonHandlers<T>(
  model: Model<T>,
  moduleName: string,
  defaultFactory: () => Partial<T>
) {
  const getSingleton = asyncHandler(async (_req: Request, res: Response) => {
    let doc = await model.findOne();
    if (!doc) {
      doc = await model.create(defaultFactory());
    }
    return sendResponse(res, { data: doc });
  });

  const updateSingleton = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    let doc = await model.findOne();
    if (!doc) {
      doc = await model.create({ ...defaultFactory(), ...req.body });
    } else {
      Object.assign(doc, req.body);
      await doc.save();
    }

    await logAdminActivity({
      adminId: req.admin?._id,
      action: 'UPDATE',
      module: moduleName,
      targetId: String((doc as { _id?: unknown })._id ?? ''),
      summary: `Updated ${moduleName}`,
    });

    return sendResponse(res, {
      message: `${moduleName} updated successfully`,
      data: doc,
    });
  });

  return { getSingleton, updateSingleton };
}

export const profileHandlers = createSingletonHandlers(Profile, 'Profile', () => ({
  fullName: 'Nitesh Malviya',
  designation: 'Founder of TimePe Accounting Services',
  tagline: 'Experience Builds Knowledge. Knowledge Builds Better Decisions.',
  shortIntroduction:
    'Accounting & finance professional with 13+ years of experience and Founder of TimePe Accounting Services (Surat, Gujarat).',
  experienceYears: '13+ Years',
  email: 'acneo51@gmail.com',
  phone: '+91 8141001515',
  linkedInUrl: 'https://www.linkedin.com/in/nitesh-malviya-2b7615177',
  introTags: [
    'Years of Experience',
    'Founder of Accounting',
    'Clarity and Ethics',
    'GST & Compliance',
    'Financial Advisory',
  ],
  verifiedStats: [
    {
      label: 'Professional Experience',
      value: '13+ Years',
      helperText: 'Verified tenure in accounting & finance',
    },
    {
      label: 'Founded Venture',
      value: 'TimePe Accounting',
      helperText: 'Services & software (timepeservice.com)',
    },
  ],
}));

export const homeHandlers = createSingletonHandlers(HomePageContent, 'HomePage', () => ({
  heroHeadline: 'Experience Builds Knowledge. Knowledge Builds Better Decisions.',
  heroSubheadline:
    'Founder of TimePe Accounting Services & TimePe Accounting Software with 13+ years of experience in financial knowledge, business understanding, and continuous learning.',
  heroPrimaryCtaLabel: 'Explore My Journey',
  heroSecondaryCtaLabel: 'Contact Me',
  heroResumeCtaLabel: 'Download Resume',
  introSectionTitle: 'Grounded in Accounting Precision & Business Clarity',
  introSectionDescription:
    'Over approximately 13 years in accounting, taxation, and financial management, every engagement has reinforced the value of integrity, structured reporting, and calm decision-making.',
  aboutPreviewTitle: 'The Journey Behind the Practice',
  aboutPreviewSummary:
    'Explore the background, ethics, and continuous learning that guide my work across financial accounting, compliance, and business operations.',
  philosophyQuote:
    'Numbers tell the true story of a business only when read with integrity, patience, and operational context.',
  philosophyAttribution: 'Nitesh Malviya',
  contactCtaTitle: "Let's Connect",
  contactCtaDescription:
    'Open to meaningful professional conversations, advisory discussions, and business enquiries.',
  contactCtaButtonLabel: 'Send an Enquiry',
  showExperienceStats: true,
  showProjectsPreview: true,
}));

export const aboutHandlers = createSingletonHandlers(AboutContent, 'AboutContent', () => ({
  headline: 'A Career Built on Discipline, Clarity, and Continuous Learning',
  professionalIntroduction:
    'Nitesh Malviya is a Surat-based accounting & finance professional with 13+ years of experience and Founder of TimePe Accounting Services.',
}));

export const settingsHandlers = createSingletonHandlers(WebsiteSettings, 'WebsiteSettings', () => ({
  siteName: 'Nitesh Malviya',
  siteTagline: 'Founder of TimePe Accounting Services',
  stickyNavbar: true,
  showProjectsNav: true,
  footerBio:
    'Founder of TimePe Accounting Services & TimePe Accounting Software with 13+ years of experience across financial reporting, taxation, and business operations.',
  copyrightText: 'Nitesh Malviya. All rights reserved.',
  newsletterEnabled: true,
  emailServiceConfigured: false,
}));

export const seoHandlers = createSingletonHandlers(SEOSettings, 'SEOSettings', () => ({
  globalTitle: 'Nitesh Malviya | Founder of TimePe Accounting Services',
  globalDescription:
    'Official personal branding and portfolio platform of Nitesh Malviya — Founder of TimePe Accounting Services with 13+ years of experience.',
  globalKeywords: ['Nitesh Malviya', 'TimePe Accounting Services', 'Accounting', 'Finance', 'GST', 'Taxation', 'Portfolio'],
}));
