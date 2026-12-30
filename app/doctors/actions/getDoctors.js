'use server';

import { getDoctors as queryDoctors } from '@/lib/repositories/doctors';

export async function getDoctors(offset, limit) {
  return queryDoctors({ offset, limit });
}
