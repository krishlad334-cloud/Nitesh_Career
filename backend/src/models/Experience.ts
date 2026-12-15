import mongoose, { Document, Schema } from 'mongoose';

export interface IExperience extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const experienceSchema = new Schema<IExperience>(
  {
    companyName: { type: String, required: true, trim: true },
    companyLogoUrl: { type: String, trim: true, default: '' },
    designation: { type: String, required: true, trim: true },
    employmentType: { type: String, trim: true, default: 'Full-Time' },
    workLocation: { type: String, trim: true, default: '' },
    startDate: { type: String, required: true, trim: true },
    endDate: { type: String, trim: true, default: '' },
    isCurrent: { type: Boolean, default: false },
    companyDescription: { type: String, default: '' },
    responsibilities: { type: [String], default: [] },
    skillsUsed: { type: [String], default: [] },
    majorContributions: { type: [String], default: [] },
    projectsHandled: { type: [String], default: [] },
    achievements: { type: [String], default: [] },
    order: { type: Number, default: 0, index: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true, collection: 'Experiences' }
);

export const Experience = mongoose.model<IExperience>('Experience', experienceSchema);
