import { Response } from 'express';
import { FilterQuery } from 'mongoose';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { IMedia, Media } from '../models/Media';
import { logAdminActivity } from '../services/activityLog.service';
import { deleteUploadedAsset, uploadAssetBuffer } from '../services/media.service';
import { ApiError } from '../utils/ApiError';
import { sendResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { escapeRegex, parsePagination } from '../utils/helpers';

export const uploadMedia = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.file) {
    throw new ApiError(400, 'Please attach a valid image or PDF file');
  }

  const folder = typeof req.body.folder === 'string' && req.body.folder.trim()
    ? req.body.folder.trim()
    : 'portfolio';
  const category = typeof req.body.category === 'string' && req.body.category.trim()
    ? req.body.category.trim()
    : 'general';
  const altText = typeof req.body.altText === 'string' ? req.body.altText.trim() : '';

  const uploaded = await uploadAssetBuffer(req.file, folder);

  const mediaDoc = await Media.create({
    filename: req.file.originalname,
    url: uploaded.url,
    publicId: uploaded.publicId,
    resourceType: uploaded.resourceType,
    mimeType: req.file.mimetype,
    sizeBytes: req.file.size,
    folder,
    category,
    altText,
    storageProvider: uploaded.storageProvider,
  });

  await logAdminActivity({
    adminId: req.admin?._id,
    action: 'UPLOAD',
    module: 'Media',
    targetId: mediaDoc._id.toString(),
    summary: `Uploaded file "${mediaDoc.filename}" (${category})`,
  });

  return sendResponse(res, {
    statusCode: 201,
    message: 'File uploaded successfully',
    data: mediaDoc,
  });
});

export const listMedia = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const filter: FilterQuery<IMedia> = {};

  if (typeof req.query.category === 'string' && req.query.category !== 'all') {
    filter.category = req.query.category.trim();
  }
  if (typeof req.query.resourceType === 'string' && req.query.resourceType !== 'all') {
    filter.resourceType = req.query.resourceType as IMedia['resourceType'];
  }

  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
  if (search) {
    const regex = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ filename: regex }, { altText: regex }, { category: regex }];
  }

  const { page, limit, skip } = parsePagination(req.query.page, req.query.limit);
  const [items, total] = await Promise.all([
    Media.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Media.countDocuments(filter),
  ]);

  return sendResponse(res, {
    data: items,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  });
});

export const deleteMedia = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const mediaDoc = await Media.findById(req.params.id);
  if (!mediaDoc) {
    throw new ApiError(404, 'Media file not found');
  }

  await deleteUploadedAsset(
    mediaDoc.publicId,
    mediaDoc.resourceType,
    mediaDoc.storageProvider
  );
  await mediaDoc.deleteOne();

  await logAdminActivity({
    adminId: req.admin?._id,
    action: 'DELETE',
    module: 'Media',
    targetId: String(req.params.id),
    summary: `Deleted media "${mediaDoc.filename}"`,
  });

  return sendResponse(res, { message: 'Media deleted successfully' });
});
