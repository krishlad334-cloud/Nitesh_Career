import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const emptyToUndefined = (val: unknown) =>
  typeof val === 'string' && val.trim() === '' ? undefined : val;

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(5000),
  NODE_ENV: z.preprocess(
    emptyToUndefined,
    z.enum(['development', 'test', 'production']).default('development')
  ),
  MONGODB_URI: z.string().trim().min(1, 'MONGODB_URI is required'),
  JWT_SECRET: z.string().trim().min(16, 'JWT_SECRET must be at least 16 characters long'),
  JWT_EXPIRES_IN: z.preprocess(emptyToUndefined, z.string().trim().default('7d')),
  FRONTEND_URL: z.preprocess(
    emptyToUndefined,
    z.string().trim().default('http://localhost:3000')
  ),
  CLOUDINARY_CLOUD_NAME: z.string().trim().optional().default(''),
  CLOUDINARY_API_KEY: z.string().trim().optional().default(''),
  CLOUDINARY_API_SECRET: z.string().trim().optional().default(''),
  ADMIN_EMAIL: z.preprocess(emptyToUndefined, z.string().trim().email().optional()),
  ADMIN_PASSWORD: z.preprocess(emptyToUndefined, z.string().min(8).optional()),
  ADMIN_NAME: z.preprocess(
    emptyToUndefined,
    z.string().trim().default('Nitesh Malviya')
  ),
  LEAD_NOTIFICATION_EMAIL: z.preprocess(
    emptyToUndefined,
    z.string().trim().email().default('acneo51@gmail.com')
  ),
  SMTP_HOST: z.preprocess(emptyToUndefined, z.string().trim().default('smtp.gmail.com')),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_USER: z.string().trim().optional().default(''),
  SMTP_PASS: z.string().trim().optional().default(''),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
