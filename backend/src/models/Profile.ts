import mongoose, { Document, Schema } from 'mongoose';

export interface ISocialLink {
  platform: string;
  label: string;
  url: string;
  isVisible: boolean;
}

export interface IVerifiedStat {
  label: string;
  value: string;
  helperText?: string;
}

export interface IProfile extends Document {
  fullName: string;
  designation: string;
  tagline: string;
  shortIntroduction: string;
  experienceYears: string;
  profilePhotoUrl: string;
  email: string;
  phone: string;
  officeAddress: string;
  location: string;
  linkedInUrl: string;
  socialLinks: ISocialLink[];
  verifiedStats: IVerifiedStat[];
  introTags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const socialLinkSchema = new Schema<ISocialLink>(
  {
    platform: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    isVisible: { type: Boolean, default: true },
  },
  { _id: false }
);

const verifiedStatSchema = new Schema<IVerifiedStat>(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
    helperText: { type: String, trim: true },
  },
  { _id: false }
);

const profileSchema = new Schema<IProfile>(
  {
    fullName: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    tagline: { type: String, trim: true, default: '' },
    shortIntroduction: { type: String, trim: true, default: '' },
    experienceYears: { type: String, trim: true, default: 'Approx. 13+ Years' },
    profilePhotoUrl: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, default: '' },
    phone: { type: String, trim: true, default: '' },
    officeAddress: { type: String, trim: true, default: '' },
    location: { type: String, trim: true, default: '' },
    linkedInUrl: { type: String, trim: true, default: '' },
    socialLinks: { type: [socialLinkSchema], default: [] },
    verifiedStats: { type: [verifiedStatSchema], default: [] },
    introTags: { type: [String], default: [] },
  },
  { timestamps: true, collection: 'Profiles' }
);

export const Profile = mongoose.model<IProfile>('Profile', profileSchema);
