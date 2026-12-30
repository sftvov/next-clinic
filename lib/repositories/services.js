import { getDb } from '@/lib/db';
import { escapeLikePattern } from '@/lib/validation';

export function getServices({ offset = 0, limit = 12 } = {}) {
  return getDb()
    .prepare('SELECT * FROM services LIMIT ? OFFSET ?')
    .all(limit, offset);
}

export function getServiceBySlug(slug) {
  return getDb()
    .prepare('SELECT * FROM services WHERE slug = ?')
    .get(slug);
}

export function getServiceSlugs() {
  return getDb().prepare('SELECT slug FROM services').all();
}

export function countServices() {
  return getDb().prepare('SELECT COUNT(*) AS total FROM services').get().total;
}

export function getServicePrices(serviceId) {
  return getDb()
    .prepare(`
      SELECT
        p.name,
        p.code,
        p.price
      FROM prices p
      LEFT JOIN service_prices sp ON p.id = sp.price_id
      WHERE sp.service_id = ?
      GROUP BY p.id
      ORDER BY p.price ASC
    `)
    .all(serviceId);
}

export function searchServices(query) {
  return getDb()
    .prepare(`
      SELECT
        s.id,
        s.name,
        s.slug,
        s.description,
        (
          SELECT MIN(p.price)
          FROM service_prices sp
          JOIN prices p ON sp.price_id = p.id
          WHERE sp.service_id = s.id
        ) AS price_from
      FROM services s
      WHERE s.name LIKE ? ESCAPE '\\'
      ORDER BY s.id
    `)
    .all(`%${escapeLikePattern(query)}%`);
}
