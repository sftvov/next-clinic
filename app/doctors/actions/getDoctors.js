'use server';

import { getDoctors as queryDoctors } from '@/lib/repositories/doctors';
import { normalizePagination } from '@/lib/validation';

export async function getDoctors(offset, limit) {
  return queryDoctors(normalizePagination(offset, limit));
}
