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

export function searchDoctors(query) {
  return getDb()
    .prepare(`${selectDoctors()} WHERE d.name LIKE ? ESCAPE '\\' ORDER BY d.id`)
    .all(`%${escapeLikePattern(query)}%`);
}
