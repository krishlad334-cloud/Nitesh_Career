import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { Resume } from '../models/Resume';
import { logAdminActivity } from '../services/activityLog.service';
import { ApiError } from '../utils/ApiError';
import { sendResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const getResume = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const isAdminScope = Boolean(req.admin && req.query.scope === 'admin');
  let resume = await Resume.findOne().sort({ updatedAt: -1 });

  if (!resume) {
    resume = await Resume.create({
      title: 'Nitesh Malviya - Professional Resume',
      fileName: 'Nitesh-Malviya-Resume.pdf',
      summary: 'Verified profile summary generated from portfolio records.',
      isVisible: true,
      useGeneratedFallback: true,
    });
  }

  if (!isAdminScope && !resume.isVisible) {
    return sendResponse(res, { data: null });
  }

  return sendResponse(res, { data: resume });
});

export const upsertResume = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  let resume = await Resume.findOne().sort({ updatedAt: -1 });

  if (!resume) {
    resume = await Resume.create(req.body);
  } else {
    Object.assign(resume, req.body);
    await resume.save();
  }

  await logAdminActivity({
    adminId: req.admin?._id,
    action: 'UPDATE',
    module: 'Resume',
    targetId: resume._id.toString(),
    summary: `Updated resume settings (${resume.title})`,
  });

  return sendResponse(res, {
    statusCode: req.method === 'POST' ? 201 : 200,
    message: 'Resume updated successfully',
    data: resume,
  });
});

export const deleteResume = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const resume = await Resume.findOne().sort({ updatedAt: -1 });
  if (!resume) {
    throw new ApiError(404, 'Resume record not found');
  }

  resume.fileUrl = '';
  resume.publicId = '';
  await resume.save();

  await logAdminActivity({
    adminId: req.admin?._id,
    action: 'DELETE',
    module: 'Resume',
    targetId: resume._id.toString(),
    summary: 'Cleared uploaded resume PDF',
  });

  return sendResponse(res, { message: 'Uploaded resume removed', data: resume });
});
