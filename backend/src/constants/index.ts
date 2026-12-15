export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
} as const;

export type AdminRole = (typeof ROLES)[keyof typeof ROLES];

export const UPLOAD_LIMITS = {
  MAX_FILE_SIZE_BYTES: 10 * 1024 * 1024, // 10 MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
  ALLOWED_DOCUMENT_TYPES: ['application/pdf'],
} as const;

export const ALLOWED_UPLOAD_MIME_TYPES: readonly string[] = [
  ...UPLOAD_LIMITS.ALLOWED_IMAGE_TYPES,
  ...UPLOAD_LIMITS.ALLOWED_DOCUMENT_TYPES,
];

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 50,
} as const;
