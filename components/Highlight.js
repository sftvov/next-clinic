// Подсвечивает все вхождения поискового запроса в тексте, оборачивая их в <mark>.
// Возвращает строку или массив строк и элементов — безопасно для серверного рендера.
export default function Highlight({ text, query }) {
  const source = typeof text === 'string' ? text : '';
  if (!source) return null;

  const needle = typeof query === 'string' ? query : '';
  if (!needle) return source;

  const haystack = source.toLowerCase();
  const target = needle.toLowerCase();

  const parts = [];
  let cursor = 0;
  let index = haystack.indexOf(target);
  let key = 0;

  while (index !== -1) {
    if (index > cursor) parts.push(source.slice(cursor, index));
    parts.push(
      <mark key={key++} className="bg-ruby/20 text-inherit rounded-sm">
        {source.slice(index, index + target.length)}
      </mark>
    );
    cursor = index + target.length;
    index = haystack.indexOf(target, cursor);
  }

  if (cursor < source.length) parts.push(source.slice(cursor));
  return parts;
}
