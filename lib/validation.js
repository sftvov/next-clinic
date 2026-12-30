// Единая точка валидации и нормализации недоверенных входных данных:
// параметров поиска, пагинации и динамических slug'ов.

export const MAX_SEARCH_QUERY_LENGTH = 100;
export const MAX_PAGE_SIZE = 100;
export const DEFAULT_PAGE_SIZE = 12;

// searchParams может прийти как массив (?q=a&q=b) — берём первое значение,
// обрезаем пробелы и ограничиваем длину.
export function normalizeSearchQuery(value) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== 'string') return '';
  return raw.trim().slice(0, MAX_SEARCH_QUERY_LENGTH);
}

// slug из маршрута: приводим к непустой строке либо возвращаем null,
// чтобы страница отдала честный 404, а не падала на нестроковом параметре.
export function normalizeSlug(value) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== 'string') return null;
  const slug = raw.trim();
  return slug.length > 0 ? slug : null;
}

// Пагинация из server actions: offset и limit приводятся к целым числам
// в допустимых границах. Некорректные значения заменяются безопасными.
export function normalizePagination(offset, limit, options = {}) {
  const defaultLimit = options.defaultLimit ?? DEFAULT_PAGE_SIZE;
  const maxLimit = options.maxLimit ?? MAX_PAGE_SIZE;
  return {
    offset: clampInteger(offset, 0, 0, Number.MAX_SAFE_INTEGER),
    limit: clampInteger(limit, defaultLimit, 1, maxLimit),
  };
}

// Экранирование спецсимволов LIKE (% и _) и самого escape-символа,
// чтобы пользовательский ввод искался буквально, а не как SQL-шаблон.
export function escapeLikePattern(value) {
  return String(value).replace(/[\\%_]/g, '\\$&');
}

function clampInteger(value, fallback, min, max) {
  const n = Number(value);
  if (!Number.isInteger(n)) return fallback;
  if (n < min) return min;
  if (n > max) return max;
  return n;
}
