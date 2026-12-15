import mongoose, { Document, Schema } from 'mongoose';

export type AchievementCategory =
  | 'Career Achievements'
  | 'Business Achievements'
  | 'Professional Awards'
  | 'Important Projects'
  | 'Recognition'
  | 'Major Contributions'
  | 'Certifications'
  | 'Important Milestones';

export interface IAchievement extends Document {
  title: string;
  category: AchievementCategory;
  dateOrYear: string;
  description: string;
  relatedOrganization?: string;
  imageUrl?: string;
  documentUrl?: string;
  isFeatured: boolean;
  order: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const achievementSchema = new Schema<IAchievement>(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Career Achievements',
        'Business Achievements',
        'Professional Awards',
        'Important Projects',
        'Recognition',
        'Major Contributions',
        'Certifications',
        'Important Milestones',
      ],
    },
    dateOrYear: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    relatedOrganization: { type: String, trim: true, default: '' },
    imageUrl: { type: String, trim: true, default: '' },
    documentUrl: { type: String, trim: true, default: '' },
    isFeatured: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0, index: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true, collection: 'Achievements' }
);

export const Achievement = mongoose.model<IAchievement>('Achievement', achievementSchema);
