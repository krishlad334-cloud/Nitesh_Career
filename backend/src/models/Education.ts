import mongoose, { Document, Schema } from 'mongoose';

export type EducationCategory =
  | 'School Education'
  | 'Higher Secondary Education'
  | 'Graduation'
  | 'Post Graduation'
  | 'Chartered Accountancy Qualification'
  | 'Professional Accounting Courses'
  | 'Other Certifications'
  | 'Workshops and Training';

export interface IEducation extends Document {
  qualificationName: string;
  category: EducationCategory;
  institutionName: string;
  boardOrUniversity: string;
  fieldOfStudy: string;
  startYear: string;
  completionYear: string;
  description: string;
  gradeOrResult?: string;
  certificateImageUrl?: string;
  certificatePdfUrl?: string;
  order: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const educationSchema = new Schema<IEducation>(
  {
    qualificationName: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'School Education',
        'Higher Secondary Education',
        'Graduation',
        'Post Graduation',
        'Chartered Accountancy Qualification',
        'Professional Accounting Courses',
        'Other Certifications',
        'Workshops and Training',
      ],
    },
    institutionName: { type: String, required: true, trim: true },
    boardOrUniversity: { type: String, trim: true, default: '' },
    fieldOfStudy: { type: String, trim: true, default: '' },
    startYear: { type: String, trim: true, default: '' },
    completionYear: { type: String, trim: true, default: '' },
    description: { type: String, default: '' },
    gradeOrResult: { type: String, trim: true, default: '' },
    certificateImageUrl: { type: String, trim: true, default: '' },
    certificatePdfUrl: { type: String, trim: true, default: '' },
    order: { type: Number, default: 0, index: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true, collection: 'Educations' }
);

export const Education = mongoose.model<IEducation>('Education', educationSchema);
