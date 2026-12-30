'use server';

import { getServices as queryServices } from '@/lib/repositories/services';

export async function getServices(offset, limit) {
  return queryServices({ offset, limit });
}
