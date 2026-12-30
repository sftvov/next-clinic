'use server';

import { getServices as queryServices } from '@/lib/repositories/services';
import { normalizePagination } from '@/lib/validation';

export async function getServices(offset, limit) {
  return queryServices(normalizePagination(offset, limit));
}
