import mongoose, { Document, Schema } from 'mongoose';

export interface IAboutContentBlock {
  heading: string;
  body: string;
  imageUrl?: string;
}

export interface IAboutMilestone {
  year: string;
  title: string;
  summary: string;
}

export interface IAboutContent extends Document {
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
  contentBlocks: IAboutContentBlock[];
  importantMilestones: IAboutMilestone[];
  createdAt: Date;
  updatedAt: Date;
}

const aboutContentBlockSchema = new Schema<IAboutContentBlock>(
  {
    heading: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    imageUrl: { type: String, trim: true },
  },
  { _id: false }
);

const aboutMilestoneSchema = new Schema<IAboutMilestone>(
  {
    year: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true },
  },
  { _id: false }
);

const aboutContentSchema = new Schema<IAboutContent>(
  {
    headline: { type: String, required: true, trim: true },
    professionalIntroduction: { type: String, default: '' },
    personalBackground: { type: String, default: '' },
    careerStartingPoint: { type: String, default: '' },
    interestInAccounting: { type: String, default: '' },
    professionalDevelopment: { type: String, default: '' },
    workPhilosophy: { type: String, default: '' },
    personalValues: { type: String, default: '' },
    professionalEthics: { type: String, default: '' },
    leadershipApproach: { type: String, default: '' },
    continuousLearning: { type: String, default: '' },
    futureGoals: { type: String, default: '' },
    profileImageUrl: { type: String, default: '' },
    highlightedQuotes: { type: [String], default: [] },
    contentBlocks: { type: [aboutContentBlockSchema], default: [] },
    importantMilestones: { type: [aboutMilestoneSchema], default: [] },
  },
  { timestamps: true, collection: 'AboutContent' }
);

export const AboutContent = mongoose.model<IAboutContent>('AboutContent', aboutContentSchema);
