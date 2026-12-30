'use server';

import { searchDoctors as querySearchDoctors } from '@/lib/repositories/doctors';
import { normalizeSearchQuery, normalizePagination } from '@/lib/validation';

export async function searchDoctors(query, offset, limit) {
  const q = normalizeSearchQuery(query);
  if (!q) return [];
  return querySearchDoctors(q, normalizePagination(offset, limit));
}
