import { getDb } from '@/lib/db';
import { escapeLikePattern } from '@/lib/validation';

// Общий набор колонок для выборки врача со специальностями и минимальной ценой.
const DOCTOR_COLUMNS = `
  d.id,
  d.name,
  d.slug,
  d.career_start_year,
  (
    SELECT GROUP_CONCAT(name, ' • ')
    FROM (
      SELECT DISTINCT s.name
      FROM doctor_specialties ds
      JOIN specialties s ON ds.specialty_id = s.id
      WHERE ds.doctor_id = d.id
    )
  ) AS specialties,
  (
    SELECT MIN(p.price)
    FROM doctor_specialties ds
    JOIN specialty_prices sp ON ds.specialty_id = sp.specialty_id
    JOIN prices p ON sp.price_id = p.id
    WHERE ds.doctor_id = d.id
  ) AS price_from
`;

function selectDoctors(extraColumns = '') {
  return `SELECT ${DOCTOR_COLUMNS}${extraColumns} FROM doctors d`;
}

export function getDoctors({ offset = 0, limit = 12 } = {}) {
  return getDb()
    .prepare(`${selectDoctors()} ORDER BY d.name LIMIT ? OFFSET ?`)
    .all(limit, offset);
}

export function getDoctorBySlug(slug) {
  return getDb()
    .prepare(`${selectDoctors(",\n  '' AS description")} WHERE d.slug = ?`)
    .get(slug);
}

export function getDoctorSlugs() {
  return getDb().prepare('SELECT slug FROM doctors').all();
}

export function countDoctors() {
  return getDb().prepare('SELECT COUNT(*) AS total FROM doctors').get().total;
}

export function getDoctorPrices(doctorId) {
  return getDb()
    .prepare(`
      SELECT
        p.name,
        p.code,
        p.price
      FROM prices p
      LEFT JOIN specialty_prices sp ON p.id = sp.price_id
      LEFT JOIN specialties s ON sp.specialty_id = s.id
      LEFT JOIN doctor_specialties ds ON s.id = ds.specialty_id
      WHERE ds.doctor_id = ?
      GROUP BY p.id
      ORDER BY p.price ASC
    `)
    .all(doctorId);
}

// Условие поиска врача: совпадение по имени или по названию любой специальности.
const DOCTOR_SEARCH_MATCH = `
  (
    d.name LIKE @contains ESCAPE '\\'
    OR EXISTS (
      SELECT 1
      FROM doctor_specialties ds
      JOIN specialties s ON ds.specialty_id = s.id
      WHERE ds.doctor_id = d.id AND s.name LIKE @contains ESCAPE '\\'
    )
  )
`;

// Сортировка по релевантности: точное имя → имя с начала → имя содержит →
// совпадение только по специальности. Ничья разрешается именем и id для стабильной пагинации.
const DOCTOR_SEARCH_ORDER = `
  ORDER BY relevance ASC, d.name ASC, d.id ASC
`;

const DOCTOR_SEARCH_RELEVANCE = `
  CASE
    WHEN d.name = @query THEN 0
    WHEN d.name LIKE @prefix ESCAPE '\\' THEN 1
    WHEN d.name LIKE @contains ESCAPE '\\' THEN 2
    ELSE 3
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

export function searchDoctors(query, { offset = 0, limit = 12 } = {}) {
  return getDb()
    .prepare(`
      ${selectDoctors(`,\n${DOCTOR_SEARCH_RELEVANCE}`)}
      WHERE ${DOCTOR_SEARCH_MATCH}
      ${DOCTOR_SEARCH_ORDER}
      LIMIT @limit OFFSET @offset
    `)
    .all({ ...searchParams(query), limit, offset });
}

export function countSearchDoctors(query) {
  return getDb()
    .prepare(`SELECT COUNT(*) AS total FROM doctors d WHERE ${DOCTOR_SEARCH_MATCH}`)
    .get({ contains: searchParams(query).contains }).total;
}
