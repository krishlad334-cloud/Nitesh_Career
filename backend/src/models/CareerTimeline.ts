import mongoose, { Document, Schema } from 'mongoose';

export type CareerStage =
  | 'Career Beginning'
  | 'First Professional Opportunity'
  | 'Learning and Development'
  | 'Career Growth'
  | 'Professional Transitions'
  | 'Business Experiences'
  | 'Important Turning Points'
  | 'Major Achievements'
  | 'Current Professional Stage';

export interface ICareerTimeline extends Document {
  title: string;
  year: string;
  startDate: string;
  endDate?: string;
  organization: string;
  designation: string;
  location: string;
  careerStage: CareerStage;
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
  createdAt: Date;
  updatedAt: Date;
}

const careerTimelineSchema = new Schema<ICareerTimeline>(
  {
    title: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true, index: true },
    startDate: { type: String, required: true, trim: true },
    endDate: { type: String, trim: true, default: '' },
    organization: { type: String, trim: true, default: '' },
    designation: { type: String, trim: true, default: '' },
    location: { type: String, trim: true, default: '' },
    careerStage: {
      type: String,
      required: true,
      enum: [
        'Career Beginning',
        'First Professional Opportunity',
        'Learning and Development',
        'Career Growth',
        'Professional Transitions',
        'Business Experiences',
        'Important Turning Points',
        'Major Achievements',
        'Current Professional Stage',
      ],
    },
    description: { type: String, required: true },
    responsibilities: { type: [String], default: [] },
    majorLearnings: { type: [String], default: [] },
    importantDecisions: { type: [String], default: [] },
    achievements: { type: [String], default: [] },
    images: { type: [String], default: [] },
    documents: {
      type: [{ label: { type: String, required: true }, url: { type: String, required: true } }],
      default: [],
    },
    isMilestone: { type: Boolean, default: false },
    order: { type: Number, default: 0, index: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true, collection: 'CareerTimelines' }
);

export const CareerTimeline = mongoose.model<ICareerTimeline>(
  'CareerTimeline',
  careerTimelineSchema
);
