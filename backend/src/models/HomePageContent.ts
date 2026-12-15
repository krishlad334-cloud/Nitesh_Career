import mongoose, { Document, Schema } from 'mongoose';

export interface IHomePageContent extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const homePageContentSchema = new Schema<IHomePageContent>(
  {
    heroHeadline: { type: String, required: true, trim: true },
    heroSubheadline: { type: String, required: true, trim: true },
    heroPrimaryCtaLabel: { type: String, default: 'Explore My Journey' },
    heroSecondaryCtaLabel: { type: String, default: 'Contact Me' },
    heroResumeCtaLabel: { type: String, default: 'Download Resume' },
    introSectionTitle: { type: String, default: 'Financial Clarity Built Over Time' },
    introSectionDescription: { type: String, default: '' },
    aboutPreviewTitle: { type: String, default: 'About the Professional Behind the Numbers' },
    aboutPreviewSummary: { type: String, default: '' },
    philosophyQuote: { type: String, default: '' },
    philosophyAttribution: { type: String, default: '' },
    contactCtaTitle: { type: String, default: "Let's Connect" },
    contactCtaDescription: { type: String, default: '' },
    contactCtaButtonLabel: { type: String, default: 'Start a Conversation' },
    showExperienceStats: { type: Boolean, default: true },
    showProjectsPreview: { type: Boolean, default: true },
  },
  { timestamps: true, collection: 'HomePageContent' }
);

export const HomePageContent = mongoose.model<IHomePageContent>(
  'HomePageContent',
  homePageContentSchema
);
