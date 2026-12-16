import { Request, Response } from 'express';
import { FilterQuery } from 'mongoose';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { ContactMessage, IContactMessage } from '../models/ContactMessage';
import { logAdminActivity } from '../services/activityLog.service';
import { sendContactLeadNotification } from '../services/email.service';
import { ApiError } from '../utils/ApiError';
import { sendResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { escapeRegex, parsePagination } from '../utils/helpers';

export const submitContactMessage = asyncHandler(async (req: Request, res: Response) => {
  const { website, ...payload } = req.body as {
    website?: string;
    fullName: string;
    email: string;
    phone?: string;
    subject: string;
    enquiryType: string;
    message: string;
  };

  // Honeypot spam protection: silently succeed without saving bot spam
  if (website && website.trim().length > 0) {
    return sendResponse(res, {
      statusCode: 201,
      message: 'Thank you for your message. We will respond shortly.',
    });
  }

  const saved = await ContactMessage.create(payload);

  // Dispatch non-blocking email notification to the configured lead inbox
  void sendContactLeadNotification(payload);

  return sendResponse(res, {
    statusCode: 201,
    message: 'Thank you for reaching out. Your enquiry has been received.',
    data: { id: saved._id },
  });
});

export const listContactMessages = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const filter: FilterQuery<IContactMessage> = {};

    if (req.query.status === 'unread') filter.isRead = false;
    if (req.query.status === 'read') filter.isRead = true;
    if (req.query.status === 'important') filter.isImportant = true;
    if (req.query.status === 'archived') {
      filter.isArchived = true;
    } else if (req.query.status !== 'all') {
      filter.isArchived = false;
    }

    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    if (search) {
      const regex = new RegExp(escapeRegex(search), 'i');
      filter.$or = [
        { fullName: regex },
        { email: regex },
        { subject: regex },
        { enquiryType: regex },
        { message: regex },
      ];
    }

    const { page, limit, skip } = parsePagination(req.query.page, req.query.limit);
    const [items, total, unreadCount] = await Promise.all([
      ContactMessage.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      ContactMessage.countDocuments(filter),
      ContactMessage.countDocuments({ isRead: false, isArchived: false }),
    ]);

    return sendResponse(res, {
      data: items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
        unreadCount,
      },
    });
  }
);

export const getContactMessageById = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      throw new ApiError(404, 'Contact message not found');
    }
    return sendResponse(res, { data: message });
  }
);

export const updateContactMessage = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const updated = await ContactMessage.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      throw new ApiError(404, 'Contact message not found');
    }

    await logAdminActivity({
      adminId: req.admin?._id,
      action: 'UPDATE',
      module: 'ContactMessages',
      targetId: String(req.params.id),
      summary: `Updated message status for "${updated.subject}"`,
    });

    return sendResponse(res, {
      message: 'Message updated',
      data: updated,
    });
  }
);

export const deleteContactMessage = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw new ApiError(404, 'Contact message not found');
    }

    await logAdminActivity({
      adminId: req.admin?._id,
      action: 'DELETE',
      module: 'ContactMessages',
      targetId: String(req.params.id),
      summary: `Deleted contact enquiry from ${deleted.email}`,
    });

    return sendResponse(res, { message: 'Message deleted' });
  }
);
