import mongoose, { Document, Schema } from 'mongoose';

export interface IMedia extends Document {
  filename: string;
  url: string;
  publicId: string;
  resourceType: 'image' | 'raw' | 'auto';
  mimeType: string;
  sizeBytes: number;
  folder: string;
  category: string;
  altText: string;
  storageProvider: 'cloudinary' | 'local';
  createdAt: Date;
  updatedAt: Date;
}

const mediaSchema = new Schema<IMedia>(
  {
    filename: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    publicId: { type: String, required: true, trim: true, index: true },
    resourceType: { type: String, enum: ['image', 'raw', 'auto'], default: 'image' },
    mimeType: { type: String, required: true },
    sizeBytes: { type: Number, required: true },
    folder: { type: String, default: 'portfolio', trim: true },
    category: { type: String, default: 'general', trim: true, index: true },
    altText: { type: String, default: '', trim: true },
    storageProvider: { type: String, enum: ['cloudinary', 'local'], default: 'cloudinary' },
  },
  { timestamps: true, collection: 'Media' }
);

export const Media = mongoose.model<IMedia>('Media', mediaSchema);
