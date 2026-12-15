import mongoose, { Document, Schema } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  category: string;
  description: string;
  experienceDuration?: string;
  proficiencyLevel?: string;
  relatedProjects: string[];
  order: number;
  isVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const skillSchema = new Schema<ISkill>(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    description: { type: String, default: '' },
    experienceDuration: { type: String, trim: true, default: '' },
    proficiencyLevel: { type: String, trim: true, default: '' },
    relatedProjects: { type: [String], default: [] },
    order: { type: Number, default: 0, index: true },
    isVisible: { type: Boolean, default: true, index: true },
  },
  { timestamps: true, collection: 'Skills' }
);

export const Skill = mongoose.model<ISkill>('Skill', skillSchema);
