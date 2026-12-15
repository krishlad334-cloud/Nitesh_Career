import multer from 'multer';
import { ALLOWED_UPLOAD_MIME_TYPES, UPLOAD_LIMITS } from '../constants';
import { ApiError } from '../utils/ApiError';

const storage = multer.memoryStorage();

export const uploadMiddleware = multer({
  storage,
  limits: {
    fileSize: UPLOAD_LIMITS.MAX_FILE_SIZE_BYTES,
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_UPLOAD_MIME_TYPES.includes(file.mimetype)) {
      cb(
        new ApiError(
          400,
          'Unsupported file type. Allowed formats: JPEG, PNG, WebP, AVIF, and PDF.'
        )
      );
      return;
    }
    cb(null, true);
  },
});
