import mongoose, { Document, Schema } from 'mongoose';

export interface IPageSEOOverride {
  route: string;
  title: string;
  description: string;
  ogImageUrl?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}

export interface ISEOSettings extends Document {
  globalTitle: string;
  globalDescription: string;
  globalKeywords: string[];
  ogImageUrl: string;
  twitterHandle: string;
  pageOverrides: IPageSEOOverride[];
  createdAt: Date;
  updatedAt: Date;
}

const pageSEOOverrideSchema = new Schema<IPageSEOOverride>(
  {
    route: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    ogImageUrl: { type: String, trim: true, default: '' },
    canonicalUrl: { type: String, trim: true, default: '' },
    noIndex: { type: Boolean, default: false },
  },
  { _id: false }
);

const seoSettingsSchema = new Schema<ISEOSettings>(
  {
    globalTitle: { type: String, required: true, trim: true },
    globalDescription: { type: String, required: true, trim: true },
    globalKeywords: { type: [String], default: [] },
    ogImageUrl: { type: String, trim: true, default: '' },
    twitterHandle: { type: String, trim: true, default: '' },
    pageOverrides: { type: [pageSEOOverrideSchema], default: [] },
  },
  { timestamps: true, collection: 'SEOSettings' }
);

export const SEOSettings = mongoose.model<ISEOSettings>('SEOSettings', seoSettingsSchema);
