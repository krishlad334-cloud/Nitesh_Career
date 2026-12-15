import fs from 'fs/promises';
import path from 'path';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary';
import { env } from '../config/env';
import { UPLOAD_LIMITS } from '../constants';
import { ApiError } from '../utils/ApiError';

export interface UploadedAssetResult {
  url: string;
  publicId: string;
  resourceType: 'image' | 'raw' | 'auto';
  storageProvider: 'cloudinary' | 'local';
}

const LOCAL_UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');

export const uploadAssetBuffer = async (
  file: Express.Multer.File,
  folder: string
): Promise<UploadedAssetResult> => {
  const isPdf = UPLOAD_LIMITS.ALLOWED_DOCUMENT_TYPES.includes(
    file.mimetype as (typeof UPLOAD_LIMITS.ALLOWED_DOCUMENT_TYPES)[number]
  );
  const resourceType: 'image' | 'raw' = isPdf ? 'raw' : 'image';

  if (isCloudinaryConfigured()) {
    const result = await new Promise<{ secure_url: string; public_id: string }>(
      (resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: `nitesh-portfolio/${folder}`,
            resource_type: resourceType,
          },
          (error, uploadResult) => {
            if (error || !uploadResult) {
              reject(error || new Error('Cloudinary upload failed'));
              return;
            }
            resolve(uploadResult);
          }
        );
        uploadStream.end(file.buffer);
      }
    );

    return {
      url: result.secure_url,
      publicId: result.public_id,
      resourceType,
      storageProvider: 'cloudinary',
    };
  }

  if (env.NODE_ENV === 'production') {
    throw new ApiError(
      503,
      'Cloudinary credentials are not configured on the server.'
    );
  }

  // Development fallback when Cloudinary keys are not yet configured
  await fs.mkdir(LOCAL_UPLOAD_DIR, { recursive: true });
  const safeBase = path
    .basename(file.originalname)
    .replace(/[^a-zA-Z0-9._-]/g, '_');
  const uniqueName = `${Date.now()}-${safeBase}`;
  const fullPath = path.join(LOCAL_UPLOAD_DIR, uniqueName);
  await fs.writeFile(fullPath, file.buffer);

  return {
    url: `/uploads/${uniqueName}`,
    publicId: `local/${uniqueName}`,
    resourceType,
    storageProvider: 'local',
  };
};

export const deleteUploadedAsset = async (
  publicId: string,
  resourceType: 'image' | 'raw' | 'auto',
  storageProvider: 'cloudinary' | 'local'
): Promise<void> => {
  if (!publicId) return;

  if (storageProvider === 'cloudinary' && isCloudinaryConfigured()) {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType === 'raw' ? 'raw' : 'image',
    });
    return;
  }

  if (storageProvider === 'local' && publicId.startsWith('local/')) {
    const filename = publicId.replace(/^local\//, '');
    const filePath = path.join(LOCAL_UPLOAD_DIR, filename);
    await fs.unlink(filePath).catch(() => undefined);
  }
};
