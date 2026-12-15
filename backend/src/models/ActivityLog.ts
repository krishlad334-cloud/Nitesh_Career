import mongoose, { Document, Schema } from 'mongoose';

export interface IActivityLog extends Document {
  adminId: mongoose.Types.ObjectId;
  action: string;
  module: string;
  targetId?: string;
  summary: string;
  createdAt: Date;
}

const activityLogSchema = new Schema<IActivityLog>(
  {
    adminId: { type: Schema.Types.ObjectId, ref: 'Admin', required: true, index: true },
    action: { type: String, required: true, trim: true },
    module: { type: String, required: true, trim: true, index: true },
    targetId: { type: String, trim: true },
    summary: { type: String, required: true, trim: true },
  },
  { timestamps: { createdAt: true, updatedAt: false }, collection: 'ActivityLogs' }
);

export const ActivityLog = mongoose.model<IActivityLog>('ActivityLog', activityLogSchema);
