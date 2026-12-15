import mongoose, { Document, Schema } from 'mongoose';

export interface ITestimonial extends Document {
  personName: string;
  designation: string;
  companyName: string;
  photoUrl?: string;
  content: string;
  linkedInUrl?: string;
  date?: string;
  isFeatured: boolean;
  isApproved: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const testimonialSchema = new Schema<ITestimonial>(
  {
    personName: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    companyName: { type: String, trim: true, default: '' },
    photoUrl: { type: String, trim: true, default: '' },
    content: { type: String, required: true },
    linkedInUrl: { type: String, trim: true, default: '' },
    date: { type: String, trim: true, default: '' },
    isFeatured: { type: Boolean, default: false, index: true },
    isApproved: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true, collection: 'Testimonials' }
);

export const Testimonial = mongoose.model<ITestimonial>('Testimonial', testimonialSchema);
