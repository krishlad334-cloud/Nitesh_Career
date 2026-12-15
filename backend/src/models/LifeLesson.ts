import mongoose, { Document, Schema } from 'mongoose';

export interface ILifeLesson extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const lifeLessonSchema = new Schema<ILifeLesson>(
  {
    title: { type: String, required: true, trim: true },
    dateOrYear: { type: String, trim: true, default: '' },
    category: { type: String, required: true, trim: true, index: true },
    shortIntroduction: { type: String, required: true },
    fullStory: { type: String, required: true },
    importantLesson: { type: String, required: true },
    imageUrl: { type: String, trim: true, default: '' },
    featuredQuote: { type: String, trim: true, default: '' },
    order: { type: Number, default: 0, index: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true, collection: 'LifeLessons' }
);

export const LifeLesson = mongoose.model<ILifeLesson>('LifeLesson', lifeLessonSchema);
