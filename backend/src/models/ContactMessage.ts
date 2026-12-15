import mongoose, { Document, Schema } from 'mongoose';

export interface IContactMessage extends Document {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  enquiryType: string;
  message: string;
  isRead: boolean;
  isImportant: boolean;
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const contactMessageSchema = new Schema<IContactMessage>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true, default: '' },
    subject: { type: String, required: true, trim: true },
    enquiryType: { type: String, required: true, trim: true, default: 'General Enquiry' },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false, index: true },
    isImportant: { type: Boolean, default: false, index: true },
    isArchived: { type: Boolean, default: false, index: true },
  },
  { timestamps: true, collection: 'ContactMessages' }
);

export const ContactMessage = mongoose.model<IContactMessage>(
  'ContactMessage',
  contactMessageSchema
);
