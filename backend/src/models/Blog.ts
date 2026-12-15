import mongoose, { Document, Schema } from 'mongoose';

export type BlogStatus = 'draft' | 'published' | 'scheduled';

export interface IBlog extends Document {
  title: string;
  subtitle?: string;
  slug: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  contentJson: Record<string, unknown>;
  excerpt: string;
  category: mongoose.Types.ObjectId | string;
  categoryName?: string;
  tags: string[];
  authorName: string;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  status: BlogStatus;
  scheduledAt?: Date | null;
  publishedAt?: Date | null;
  isFeatured: boolean;
  readingTimeMinutes: number;
  viewsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const blogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true, default: '' },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    featuredImage: { type: String, trim: true, default: '' },
    featuredImageAlt: { type: String, trim: true, default: '' },
    contentJson: { type: Schema.Types.Mixed, required: true },
    excerpt: { type: String, default: '' },
    category: { type: Schema.Types.ObjectId, ref: 'BlogCategory', required: true, index: true },
    tags: { type: [String], default: [], index: true },
    authorName: { type: String, required: true, trim: true },
    seoTitle: { type: String, trim: true, default: '' },
    seoDescription: { type: String, trim: true, default: '' },
    canonicalUrl: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['draft', 'published', 'scheduled'],
      default: 'draft',
      index: true,
    },
    scheduledAt: { type: Date, default: null, index: true },
    publishedAt: { type: Date, default: null, index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    readingTimeMinutes: { type: Number, default: 1 },
    viewsCount: { type: Number, default: 0 },
  },
  { timestamps: true, collection: 'Blogs' }
);

blogSchema.index({ title: 'text', subtitle: 'text', excerpt: 'text', tags: 'text' });

export const Blog = mongoose.model<IBlog>('Blog', blogSchema);
