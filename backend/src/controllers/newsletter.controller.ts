import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { NewsletterSubscriber } from '../models/NewsletterSubscriber';
import { WebsiteSettings } from '../models/WebsiteSettings';
import { logAdminActivity } from '../services/activityLog.service';
import { sendNewsletterLeadNotification } from '../services/email.service';
import { ApiError } from '../utils/ApiError';
import { sendResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { escapeRegex, parsePagination } from '../utils/helpers';

export const subscribeNewsletter = asyncHandler(async (req: Request, res: Response) => {
  const settings = await WebsiteSettings.findOne();
  if (settings && !settings.newsletterEnabled) {
    throw new ApiError(400, 'Newsletter subscriptions are currently disabled');
  }

  const email = (req.body.email as string).toLowerCase().trim();
  const existing = await NewsletterSubscriber.findOne({ email });

  if (existing) {
    if (existing.status === 'subscribed') {
      throw new ApiError(409, 'This email address is already subscribed');
    }
    existing.status = 'subscribed';
    existing.subscribedAt = new Date();
    existing.unsubscribedAt = null;
    await existing.save();

    return sendResponse(res, {
      statusCode: 200,
      message: 'Welcome back! Your subscription has been reactivated.',
      data: existing,
    });
  }

  const created = await NewsletterSubscriber.create({ email });
  void sendNewsletterLeadNotification(email);

  return sendResponse(res, {
    statusCode: 201,
    message: 'Subscribed successfully.',
    data: created,
  });
});

export const unsubscribeNewsletter = asyncHandler(async (req: Request, res: Response) => {
  const email = (req.body.email as string).toLowerCase().trim();
  const subscriber = await NewsletterSubscriber.findOne({ email });

  if (!subscriber) {
    throw new ApiError(404, 'Subscription record not found for this email');
  }

  subscriber.status = 'unsubscribed';
  subscriber.unsubscribedAt = new Date();
  await subscriber.save();

  return sendResponse(res, {
    message: 'You have been unsubscribed successfully.',
  });
});

export const listSubscribers = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const filter: Record<string, unknown> = {};
    if (typeof req.query.status === 'string' && req.query.status !== 'all') {
      filter.status = req.query.status;
    }

    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    if (search) {
      filter.email = new RegExp(escapeRegex(search), 'i');
    }

    const { page, limit, skip } = parsePagination(req.query.page, req.query.limit);
    const [items, total, activeCount] = await Promise.all([
      NewsletterSubscriber.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      NewsletterSubscriber.countDocuments(filter),
      NewsletterSubscriber.countDocuments({ status: 'subscribed' }),
    ]);

    return sendResponse(res, {
      data: items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
        activeCount,
      },
    });
  }
);

export const deleteSubscriber = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const deleted = await NewsletterSubscriber.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw new ApiError(404, 'Subscriber not found');
    }

    await logAdminActivity({
      adminId: req.admin?._id,
      action: 'DELETE',
      module: 'Newsletter',
      targetId: String(req.params.id),
      summary: `Removed subscriber ${deleted.email}`,
    });

    return sendResponse(res, { message: 'Subscriber removed' });
  }
);
