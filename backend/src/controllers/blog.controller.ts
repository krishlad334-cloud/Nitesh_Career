import { Request, Response } from 'express';
import { FilterQuery, SortOrder } from 'mongoose';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { Blog, IBlog } from '../models/Blog';
import { BlogCategory } from '../models/BlogCategory';
import { logAdminActivity } from '../services/activityLog.service';
import { ApiError } from '../utils/ApiError';
import { sendResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import {
  calculateReadingTime,
  escapeRegex,
  extractTextFromTiptap,
  parsePagination,
  slugify,
} from '../utils/helpers';

// Blog Categories
export const listBlogCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = await BlogCategory.find().sort({ name: 1 });
  return sendResponse(res, { data: categories });
});

export const createBlogCategory = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const { name, description } = req.body as {
      name: string;
      slug?: string;
      description?: string;
    };
    const slug = slugify(req.body.slug || name);
    const existing = await BlogCategory.findOne({ $or: [{ slug }, { name }] });
    if (existing) {
      throw new ApiError(409, 'A blog category with this name or slug already exists');
    }

    const created = await BlogCategory.create({ name, slug, description: description || '' });
    await logAdminActivity({
      adminId: req.admin?._id,
      action: 'CREATE',
      module: 'BlogCategories',
      targetId: created._id.toString(),
      summary: `Created blog category "${name}"`,
    });

    return sendResponse(res, {
      statusCode: 201,
      message: 'Blog category created',
      data: created,
    });
  }
);

export const updateBlogCategory = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const { name, description } = req.body as {
      name: string;
      slug?: string;
      description?: string;
    };
    const slug = slugify(req.body.slug || name);

    const updated = await BlogCategory.findByIdAndUpdate(
      req.params.id,
      { name, slug, description: description || '' },
      { new: true, runValidators: true }
    );
    if (!updated) {
      throw new ApiError(404, 'Blog category not found');
    }

    return sendResponse(res, {
      message: 'Blog category updated',
      data: updated,
    });
  }
);

export const deleteBlogCategory = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const usedCount = await Blog.countDocuments({ category: req.params.id });
    if (usedCount > 0) {
      throw new ApiError(
        400,
        'Cannot delete category while articles are assigned to it. Reassign those articles first.'
      );
    }

    const deleted = await BlogCategory.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw new ApiError(404, 'Blog category not found');
    }

    return sendResponse(res, { message: 'Blog category deleted' });
  }
);

// Blogs
export const listBlogs = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const isAdminScope = Boolean(req.admin && req.query.scope === 'admin');
  const filter: FilterQuery<IBlog> = {};

  if (!isAdminScope) {
    filter.status = 'published';
  } else if (typeof req.query.status === 'string' && req.query.status !== 'all') {
    filter.status = req.query.status as IBlog['status'];
  }

  if (typeof req.query.category === 'string' && req.query.category !== 'all') {
    const catParam = req.query.category.trim();
    const matchedCat = await BlogCategory.findOne({
      $or: [{ slug: catParam.toLowerCase() }, ...(catParam.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: catParam }] : [])],
    });
    if (matchedCat) {
      filter.category = matchedCat._id;
    } else {
      return sendResponse(res, {
        data: [],
        meta: { page: 1, limit: 10, total: 0, totalPages: 1 },
      });
    }
  }

  if (typeof req.query.tag === 'string' && req.query.tag.trim()) {
    filter.tags = req.query.tag.trim();
  }

  if (req.query.featured === 'true') {
    filter.isFeatured = true;
  }

  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
  if (search) {
    const regex = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ title: regex }, { subtitle: regex }, { excerpt: regex }, { tags: regex }];
  }

  const sortBy: Record<string, SortOrder> =
    req.query.sort === 'popular'
      ? { viewsCount: -1, publishedAt: -1 }
      : isAdminScope
        ? { updatedAt: -1 }
        : { publishedAt: -1, createdAt: -1 };

  const { page, limit, skip } = parsePagination(req.query.page, req.query.limit);
  const [items, total] = await Promise.all([
    Blog.find(filter)
      .populate('category', 'name slug')
      .sort(sortBy)
      .skip(skip)
      .limit(limit),
    Blog.countDocuments(filter),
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

export const getBlogBySlugOrId = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const param = String(req.params.slug);
    const isAdminScope = Boolean(req.admin && req.query.scope === 'admin');
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(param);

    const query: FilterQuery<IBlog> = isObjectId ? { _id: param } : { slug: param.toLowerCase() };
    if (!isAdminScope) {
      query.status = 'published';
    }

    const blog = await Blog.findOne(query).populate('category', 'name slug');
    if (!blog) {
      throw new ApiError(404, 'Blog article not found');
    }

    if (!isAdminScope) {
      await Blog.updateOne({ _id: blog._id }, { $inc: { viewsCount: 1 } });
      blog.viewsCount += 1;
    }

    const publishedFilter: FilterQuery<IBlog> = {
      status: 'published',
      _id: { $ne: blog._id },
    };

    const [related, prevArticle, nextArticle] = await Promise.all([
      Blog.find({ ...publishedFilter, category: blog.category })
        .populate('category', 'name slug')
        .sort({ publishedAt: -1 })
        .limit(3),
      blog.publishedAt
        ? Blog.findOne({
            status: 'published',
            publishedAt: { $lt: blog.publishedAt },
          })
            .select('title slug publishedAt')
            .sort({ publishedAt: -1 })
        : Promise.resolve(null),
      blog.publishedAt
        ? Blog.findOne({
            status: 'published',
            publishedAt: { $gt: blog.publishedAt },
          })
            .select('title slug publishedAt')
            .sort({ publishedAt: 1 })
        : Promise.resolve(null),
    ]);

    return sendResponse(res, {
      data: {
        blog,
        related,
        previous: prevArticle,
        next: nextArticle,
      },
    });
  }
);

export const createBlog = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const payload = req.body;
  const baseSlug = slugify(payload.slug || payload.title);
  if (!baseSlug) {
    throw new ApiError(400, 'Could not derive a valid URL slug from title');
  }

  const slugExists = await Blog.findOne({ slug: baseSlug });
  if (slugExists) {
    throw new ApiError(409, `Slug "${baseSlug}" is already in use`);
  }

  const plainText = extractTextFromTiptap(payload.contentJson);
  const excerpt =
    payload.excerpt?.trim() ||
    (plainText.length > 180 ? `${plainText.slice(0, 177).trim()}...` : plainText);
  const readingTimeMinutes = calculateReadingTime(payload.contentJson, excerpt);

  let scheduledAt: Date | null = null;
  let publishedAt: Date | null = null;
  if (payload.status === 'scheduled') {
    if (!payload.scheduledAt) {
      throw new ApiError(400, 'scheduledAt date is required when scheduling a blog');
    }
    scheduledAt = new Date(payload.scheduledAt);
    if (Number.isNaN(scheduledAt.getTime())) {
      throw new ApiError(400, 'Invalid scheduled publication date');
    }
  } else if (payload.status === 'published') {
    publishedAt = new Date();
  }

  const created = await Blog.create({
    ...payload,
    slug: baseSlug,
    excerpt,
    readingTimeMinutes,
    scheduledAt,
    publishedAt,
  });

  await logAdminActivity({
    adminId: req.admin?._id,
    action: 'CREATE',
    module: 'Blogs',
    targetId: created._id.toString(),
    summary: `Created blog "${created.title}" (${created.status})`,
  });

  const populated = await created.populate('category', 'name slug');
  return sendResponse(res, {
    statusCode: 201,
    message: 'Blog article created successfully',
    data: populated,
  });
});

export const updateBlog = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const existing = await Blog.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, 'Blog article not found');
  }

  const payload = req.body;
  const nextSlug = slugify(payload.slug || payload.title);
  if (!nextSlug) {
    throw new ApiError(400, 'Could not derive a valid URL slug');
  }

  const conflict = await Blog.findOne({ slug: nextSlug, _id: { $ne: existing._id } });
  if (conflict) {
    throw new ApiError(409, `Slug "${nextSlug}" is already used by another article`);
  }

  const plainText = extractTextFromTiptap(payload.contentJson);
  const excerpt =
    payload.excerpt?.trim() ||
    (plainText.length > 180 ? `${plainText.slice(0, 177).trim()}...` : plainText);
  const readingTimeMinutes = calculateReadingTime(payload.contentJson, excerpt);

  let scheduledAt: Date | null = existing.scheduledAt ?? null;
  let publishedAt: Date | null = existing.publishedAt ?? null;

  if (payload.status === 'published') {
    publishedAt = existing.publishedAt || new Date();
    scheduledAt = null;
  } else if (payload.status === 'scheduled') {
    if (!payload.scheduledAt) {
      throw new ApiError(400, 'scheduledAt date is required when scheduling a blog');
    }
    scheduledAt = new Date(payload.scheduledAt);
    publishedAt = null;
  } else {
    scheduledAt = null;
    publishedAt = null;
  }

  Object.assign(existing, {
    ...payload,
    slug: nextSlug,
    excerpt,
    readingTimeMinutes,
    scheduledAt,
    publishedAt,
  });

  await existing.save();

  await logAdminActivity({
    adminId: req.admin?._id,
    action: 'UPDATE',
    module: 'Blogs',
    targetId: existing._id.toString(),
    summary: `Updated blog "${existing.title}" (${existing.status})`,
  });

  const populated = await existing.populate('category', 'name slug');
  return sendResponse(res, {
    message: 'Blog article updated successfully',
    data: populated,
  });
});

export const deleteBlog = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const deleted = await Blog.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new ApiError(404, 'Blog article not found');
  }

  await logAdminActivity({
    adminId: req.admin?._id,
    action: 'DELETE',
    module: 'Blogs',
    targetId: String(req.params.id),
    summary: `Deleted blog "${deleted.title}"`,
  });

  return sendResponse(res, { message: 'Blog article deleted successfully' });
});
