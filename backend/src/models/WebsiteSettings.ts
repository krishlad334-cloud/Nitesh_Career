import mongoose, { Document, Schema } from 'mongoose';

export interface IFooterLink {
  label: string;
  href: string;
  isVisible: boolean;
}

export interface IWebsiteSettings extends Document {
  siteName: string;
  siteTagline: string;
  logoUrl: string;
  stickyNavbar: boolean;
  showProjectsNav: boolean;
  footerBio: string;
  footerQuickLinks: IFooterLink[];
  copyrightText: string;
  privacyPolicyContent: string;
  termsContent: string;
  newsletterEnabled: boolean;
  emailServiceConfigured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const footerLinkSchema = new Schema<IFooterLink>(
  {
    label: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
    isVisible: { type: Boolean, default: true },
  },
  { _id: false }
);

const websiteSettingsSchema = new Schema<IWebsiteSettings>(
  {
    siteName: { type: String, required: true, trim: true, default: 'Nitesh Malviya' },
    siteTagline: { type: String, trim: true, default: 'Accounting & Finance Professional' },
    logoUrl: { type: String, trim: true, default: '' },
    stickyNavbar: { type: Boolean, default: true },
    showProjectsNav: { type: Boolean, default: true },
    footerBio: { type: String, default: '' },
    footerQuickLinks: { type: [footerLinkSchema], default: [] },
    copyrightText: { type: String, default: 'All rights reserved.' },
    privacyPolicyContent: { type: String, default: '' },
    termsContent: { type: String, default: '' },
    newsletterEnabled: { type: Boolean, default: true },
    emailServiceConfigured: { type: Boolean, default: false },
  },
  { timestamps: true, collection: 'WebsiteSettings' }
);

export const WebsiteSettings = mongoose.model<IWebsiteSettings>(
  'WebsiteSettings',
  websiteSettingsSchema
);
