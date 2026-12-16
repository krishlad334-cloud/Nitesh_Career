import bcrypt from 'bcryptjs';
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { Admin } from '../models/Admin';
import { logAdminActivity } from '../services/activityLog.service';
import { ApiError } from '../utils/ApiError';
import { sendResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

const getCookieOptions = () => ({
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: (env.NODE_ENV === 'production' ? 'none' : 'lax') as 'none' | 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body as { email: string; password: string };

  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  if (!admin || !admin.isActive) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isValid = await bcrypt.compare(password, admin.passwordHash);
  if (!isValid) {
    throw new ApiError(401, 'Invalid email or password');
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = jwt.sign(
    { sub: admin._id.toString(), role: admin.role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'] }
  );

  res.cookie('admin_token', token, getCookieOptions());

  await logAdminActivity({
    adminId: admin._id,
    action: 'LOGIN',
    module: 'Auth',
    summary: `${admin.email} signed into the admin dashboard`,
  });

  return sendResponse(res, {
    message: 'Login successful',
    data: {
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    },
  });
});

export const logout = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  res.clearCookie('admin_token', {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
    path: '/',
  });

  if (req.admin) {
    await logAdminActivity({
      adminId: req.admin._id,
      action: 'LOGOUT',
      module: 'Auth',
      summary: `${req.admin.email} signed out`,
    });
  }

  return sendResponse(res, { message: 'Logged out successfully' });
});

export const getMe = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.admin) {
    throw new ApiError(401, 'Authentication required');
  }

  return sendResponse(res, {
    data: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      lastLoginAt: req.admin.lastLoginAt,
      createdAt: req.admin.createdAt,
    },
  });
});

export const changePassword = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    if (!req.admin) {
      throw new ApiError(401, 'Authentication required');
    }

    const { currentPassword, newPassword } = req.body as {
      currentPassword: string;
      newPassword: string;
    };

    const admin = await Admin.findById(req.admin._id).select('+passwordHash');
    if (!admin) {
      throw new ApiError(404, 'Admin account not found');
    }

    const isMatch = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!isMatch) {
      throw new ApiError(400, 'Current password is incorrect');
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 12);
    await admin.save();

    await logAdminActivity({
      adminId: admin._id,
      action: 'UPDATE',
      module: 'AdminAccount',
      summary: 'Admin password updated',
    });

    return sendResponse(res, { message: 'Password updated successfully' });
  }
);

export const updateAccount = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    if (!req.admin) {
      throw new ApiError(401, 'Authentication required');
    }

    const { name, email } = req.body as { name: string; email: string };
    const existing = await Admin.findOne({
      email: email.toLowerCase(),
      _id: { $ne: req.admin._id },
    });
    if (existing) {
      throw new ApiError(409, 'Another account is already using that email address');
    }

    const updated = await Admin.findByIdAndUpdate(
      req.admin._id,
      { name, email: email.toLowerCase() },
      { new: true }
    );

    await logAdminActivity({
      adminId: req.admin._id,
      action: 'UPDATE',
      module: 'AdminAccount',
      summary: `Updated admin profile (${email})`,
    });

    return sendResponse(res, {
      message: 'Account details updated',
      data: updated,
    });
  }
);
