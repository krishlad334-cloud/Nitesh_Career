import { Response } from 'express';
import { FilterQuery, Model } from 'mongoose';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { logAdminActivity } from '../services/activityLog.service';
import { ApiError } from '../utils/ApiError';
import { sendResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { escapeRegex, parsePagination } from '../utils/helpers';

interface CrudFactoryOptions {
  moduleName: string;
  visibilityField?: 'isPublished' | 'isVisible' | 'isApproved';
  searchFields?: string[];
  filterFields?: string[];
  defaultSort?: Record<string, 1 | -1>;
}

export function createCrudController<T>(model: Model<T>, options: CrudFactoryOptions) {
  const {
    moduleName,
    visibilityField = 'isPublished',
    searchFields = ['title', 'name', 'description'],
    filterFields = ['category'],
    defaultSort = { order: 1, createdAt: -1 },
  } = options;

  const list = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const isAdminScope = Boolean(req.admin && req.query.scope === 'admin');
    const filter: Record<string, unknown> = {};

    if (!isAdminScope && visibilityField) {
      filter[visibilityField] = true;
    }

    for (const field of filterFields) {
      const value = req.query[field];
      if (typeof value === 'string' && value.trim() && value !== 'all') {
        filter[field] = value.trim();
      }
    }

    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }

    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    if (search && searchFields.length > 0) {
      const regex = new RegExp(escapeRegex(search), 'i');
      filter.$or = searchFields.map((field) => ({ [field]: regex }));
    }

    const usePagination = req.query.page !== undefined || req.query.limit !== undefined;
    if (!usePagination) {
      const items = await model.find(filter as FilterQuery<T>).sort(defaultSort);
      return sendResponse(res, { data: items });
    }

    const { page, limit, skip } = parsePagination(req.query.page, req.query.limit);
    const [items, total] = await Promise.all([
      model.find(filter as FilterQuery<T>).sort(defaultSort).skip(skip).limit(limit),
      model.countDocuments(filter as FilterQuery<T>),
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

  const getById = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const doc = await model.findById(req.params.id);
    if (!doc) {
      throw new ApiError(404, `${moduleName} record not found`);
    }

    const isAdminScope = Boolean(req.admin && req.query.scope === 'admin');
    if (
      !isAdminScope &&
      visibilityField &&
      (doc as unknown as Record<string, unknown>)[visibilityField] === false
    ) {
      throw new ApiError(404, `${moduleName} record not found`);
    }

    return sendResponse(res, { data: doc });
  });

  const create = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const created = await model.create(req.body);
    await logAdminActivity({
      adminId: req.admin?._id,
      action: 'CREATE',
      module: moduleName,
      targetId: String((created as { _id?: unknown })._id ?? ''),
      summary: `Created ${moduleName} entry`,
    });

    return sendResponse(res, {
      statusCode: 201,
      message: `${moduleName} created successfully`,
      data: created,
    });
  });

  const update = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const updated = await model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      throw new ApiError(404, `${moduleName} record not found`);
    }

    await logAdminActivity({
      adminId: req.admin?._id,
      action: 'UPDATE',
      module: moduleName,
      targetId: String(req.params.id),
      summary: `Updated ${moduleName} entry`,
    });

    return sendResponse(res, {
      message: `${moduleName} updated successfully`,
      data: updated,
    });
  });

  const remove = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const deleted = await model.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw new ApiError(404, `${moduleName} record not found`);
    }

    await logAdminActivity({
      adminId: req.admin?._id,
      action: 'DELETE',
      module: moduleName,
      targetId: String(req.params.id),
      summary: `Deleted ${moduleName} entry`,
    });

    return sendResponse(res, {
      message: `${moduleName} deleted successfully`,
    });
  });

  return { list, getById, create, update, remove };
}
