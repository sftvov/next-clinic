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

// Услуга ищется по названию, описанию и коду входящих в неё прайс-позиций.
const SERVICE_SEARCH_MATCH = `
  (
    s.name LIKE @contains ESCAPE '\\'
    OR s.description LIKE @contains ESCAPE '\\'
    OR EXISTS (
      SELECT 1
      FROM service_prices sp
      JOIN prices p ON sp.price_id = p.id
      WHERE sp.service_id = s.id AND p.code LIKE @contains ESCAPE '\\'
    )
  )
`;

// Сортировка по релевантности: точное название → с начала → содержит →
// совпадение по коду прайса → только по описанию.
const SERVICE_SEARCH_RELEVANCE = `
  CASE
    WHEN s.name = @query THEN 0
    WHEN s.name LIKE @prefix ESCAPE '\\' THEN 1
    WHEN s.name LIKE @contains ESCAPE '\\' THEN 2
    WHEN EXISTS (
      SELECT 1
      FROM service_prices sp
      JOIN prices p ON sp.price_id = p.id
      WHERE sp.service_id = s.id AND p.code LIKE @contains ESCAPE '\\'
    ) THEN 3
    ELSE 4
  END AS relevance
`;

function searchParams(query) {
  const escaped = escapeLikePattern(query);
  return {
    query,
    prefix: `${escaped}%`,
    contains: `%${escaped}%`,
  };
}

export function searchServices(query, { offset = 0, limit = 12 } = {}) {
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
        ) AS price_from,
        ${SERVICE_SEARCH_RELEVANCE}
      FROM services s
      WHERE ${SERVICE_SEARCH_MATCH}
      ORDER BY relevance ASC, s.name ASC, s.id ASC
      LIMIT @limit OFFSET @offset
    `)
    .all({ ...searchParams(query), limit, offset });
}

export function countSearchServices(query) {
  return getDb()
    .prepare(`SELECT COUNT(*) AS total FROM services s WHERE ${SERVICE_SEARCH_MATCH}`)
    .get({ contains: searchParams(query).contains }).total;
}
