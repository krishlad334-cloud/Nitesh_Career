import mongoose from 'mongoose';
import { ActivityLog } from '../models/ActivityLog';

interface LogParams {
  adminId?: mongoose.Types.ObjectId | string;
  action: string;
  module: string;
  targetId?: string;
  summary: string;
}

export const logAdminActivity = async (params: LogParams): Promise<void> => {
  if (!params.adminId) return;
  try {
    await ActivityLog.create({
      adminId: params.adminId,
      action: params.action,
      module: params.module,
      targetId: params.targetId,
      summary: params.summary,
    });
  } catch (error) {
    console.error('Failed to record activity log:', error);
  }
};
