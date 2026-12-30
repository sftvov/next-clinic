'use server';

import { searchServices as querySearchServices } from '@/lib/repositories/services';
import { normalizeSearchQuery, normalizePagination } from '@/lib/validation';

export async function searchServices(query, offset, limit) {
  const q = normalizeSearchQuery(query);
  if (!q) return [];
  return querySearchServices(q, normalizePagination(offset, limit));
}
