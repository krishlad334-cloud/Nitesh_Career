import mongoose, { Document, Schema } from 'mongoose';

export interface IResume extends Document {
  title: string;
  fileUrl: string;
  publicId?: string;
  fileName: string;
  summary: string;
  updatedDateLabel: string;
  isVisible: boolean;
  useGeneratedFallback: boolean;
  storageProvider?: 'cloudinary' | 'local' | 'external';
  createdAt: Date;
  updatedAt: Date;
}

const resumeSchema = new Schema<IResume>(
  {
    title: { type: String, required: true, trim: true, default: 'Professional Resume' },
    fileUrl: { type: String, trim: true, default: '' },
    publicId: { type: String, trim: true, default: '' },
    fileName: { type: String, trim: true, default: 'Nitesh-Malviya-Resume.pdf' },
    summary: { type: String, default: '' },
    updatedDateLabel: { type: String, default: '' },
    isVisible: { type: Boolean, default: true },
    useGeneratedFallback: { type: Boolean, default: true },
    storageProvider: {
      type: String,
      enum: ['cloudinary', 'local', 'external'],
      default: 'external',
    },
  },
  { timestamps: true, collection: 'Resume' }
);

export const Resume = mongoose.model<IResume>('Resume', resumeSchema);
