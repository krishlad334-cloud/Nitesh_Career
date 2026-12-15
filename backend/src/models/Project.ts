import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  title: string;
  category: string;
  description: string;
  organizationOrClient?: string;
  problemStatement: string;
  approach: string;
  solution: string;
  responsibilities: string[];
  results: string[];
  images: string[];
  documents: { label: string; url: string }[];
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    description: { type: String, required: true },
    organizationOrClient: { type: String, trim: true, default: '' },
    problemStatement: { type: String, default: '' },
    approach: { type: String, default: '' },
    solution: { type: String, default: '' },
    responsibilities: { type: [String], default: [] },
    results: { type: [String], default: [] },
    images: { type: [String], default: [] },
    documents: {
      type: [{ label: { type: String, required: true }, url: { type: String, required: true } }],
      default: [],
    },
    isFeatured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true, collection: 'Projects' }
);

export const Project = mongoose.model<IProject>('Project', projectSchema);
