import { PAGINATION } from '../constants';

export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const escapeRegex = (value: string): string => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

export const parsePagination = (
  pageParam?: unknown,
  limitParam?: unknown
): { page: number; limit: number; skip: number } => {
  const page = Math.max(1, Number(pageParam) || PAGINATION.DEFAULT_PAGE);
  const rawLimit = Number(limitParam) || PAGINATION.DEFAULT_LIMIT;
  const limit = Math.min(PAGINATION.MAX_LIMIT, Math.max(1, rawLimit));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

export const extractTextFromTiptap = (node: unknown): string => {
  if (!node || typeof node !== 'object') return '';
  const record = node as Record<string, unknown>;
  const parts: string[] = [];

  if (typeof record.text === 'string') {
    parts.push(record.text);
  }
  if (Array.isArray(record.content)) {
    for (const child of record.content) {
      parts.push(extractTextFromTiptap(child));
    }
  }

  return parts.join(' ').replace(/\s+/g, ' ').trim();
};

export const calculateReadingTime = (contentJson: unknown, fallbackText = ''): number => {
  const plainText = extractTextFromTiptap(contentJson) || fallbackText;
  const wordCount = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;
  return Math.max(1, Math.ceil(wordCount / 200));
};
