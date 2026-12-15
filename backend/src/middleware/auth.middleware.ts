import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AdminRole } from '../constants';
import { Admin, IAdmin } from '../models/Admin';
import { ApiError } from '../utils/ApiError';

export interface AuthenticatedRequest extends Request {
  admin?: IAdmin;
}

interface JwtPayload {
  sub: string;
  role: AdminRole;
}

const extractToken = (req: Request): string | null => {
  if (req.cookies?.admin_token && typeof req.cookies.admin_token === 'string') {
    return req.cookies.admin_token;
  }
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
};

export const authenticateAdmin = async (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = extractToken(req);
    if (!token) {
      throw new ApiError(401, 'Authentication required');
    }

    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    const admin = await Admin.findById(decoded.sub);
    if (!admin || !admin.isActive) {
      throw new ApiError(401, 'Invalid or inactive admin session');
    }

    req.admin = admin;
    next();
  } catch (error) {
    if (error instanceof ApiError) {
      next(error);
      return;
    }
    next(new ApiError(401, 'Invalid or expired authentication token'));
  }
};

export const optionalAuthenticateAdmin = async (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = extractToken(req);
    if (!token) {
      next();
      return;
    }
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    const admin = await Admin.findById(decoded.sub);
    if (admin && admin.isActive) {
      req.admin = admin;
    }
  } catch {
    // Ignore invalid optional tokens on public endpoints
  }
  next();
};

export const requireRoles = (...allowedRoles: AdminRole[]) => {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    if (!req.admin) {
      next(new ApiError(401, 'Authentication required'));
      return;
    }
    if (!allowedRoles.includes(req.admin.role)) {
      next(new ApiError(403, 'You do not have permission to perform this action'));
      return;
    }
    next();
  };
};
