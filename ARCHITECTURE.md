# Архитектура проекта next-clinic

Документ описывает устройство проекта «клиника»: стек, структуру каталогов, слой данных,
маршрутизацию, представление, стили, SEO и обработку состояний. Текущие нерешённые проблемы
вынесены отдельно в [`PROJECT_REVIEW.md`](PROJECT_REVIEW.md).

## Обзор

Приложение на **Next.js 16 (App Router, Turbopack)** и **React 19** с серверными компонентами.
Данные хранятся в **SQLite** (драйвер `better-sqlite3`, синхронный). Вёрстка — **Tailwind CSS v4**,
изображения выводятся через `next/image`. Переходы между страницами — обычная навигация Next.js.

Это незаконченное приложение клиники: каталог врачей и медицинских услуг, прайс-листы,
поиск и SEO-страницы профилей.

## Стек и зависимости

| Пакет | Назначение |
| --- | --- |
| `next` 16.2.10 | фреймворк, App Router, Turbopack |
| `react` / `react-dom` 19.2.4 | UI, серверные компоненты |
| `better-sqlite3` ^12 | синхронный драйвер SQLite |
| `transliteration` ^2.6.1 | генерация slug из кириллицы |
| `tailwindcss` ^4 + `@tailwindcss/postcss` | стили |
| `eslint` ^9 + `eslint-config-next` | линтинг |

Скрипты в [`package.json`](package.json:6):

- `npm run dev` — dev-сервер.
- `npm run build` — production-сборка (88 страниц).
- `npm run start` — запуск собранного приложения.
- `npm run lint` — ESLint (0 ошибок).
- `npm run seed` — `node scripts/seed-doctors.js && node scripts/seed-services.js`.

## Структура каталогов

```
app/                     маршруты App Router и глобальные файлы
  layout.js              корневой layout: шрифты, метаданные, оболочка (Header, main, Footer)
  page.js                главная
  globals.css            Tailwind v4 + дизайн-токены
  error.js               error boundary (клиентский)
  loading.js             индикатор загрузки
  not-found.js           страница 404
  sitemap.js             генерация sitemap.xml из данных БД
  robots.js              генерация robots.txt
  doctors/
    page.js              список врачей
    [slug]/page.js       профиль врача (SSG)
    actions/getDoctors.js server action для догрузки
  services/
    page.js              список услуг
    [slug]/page.js       профиль услуги (SSG)
    actions/getServices.js server action для догрузки
  search/page.js         результаты поиска
  search/actions/        server actions догрузки результатов поиска
  sql-test/page.js       отладочная страница дампов SQL
components/              переиспользуемые презентационные компоненты
  DoctorCard.js, ServiceCard.js, Search.js, Highlight.js, LoadMoreButton.js, BreadcrumbsItems.js
views/                   составные блоки страниц (списки, профили, прайс, поиск, SQL)
  DoctorsList.js, ServicesList.js, SearchResults.js, DoctorProfile.js, ServiceProfile.js,
  PriceList.js, SqlQuery.js
layouts/                 каркас страницы
  Header.js, Footer.js, Breadcrumbs.js
lib/                     слой данных
  db.js                  единое соединение с SQLite
  validation.js          нормализация и валидация входных данных
  site.js                базовый URL и тексты сайта (метаданные, sitemap, robots)
  repositories/doctors.js, services.js  запросы по доменам
data/                    исходные данные для сидинга
  doctors.js (doctorsData), services.js (servicesData)
scripts/                 скрипты сидинга и миграций
  seed-doctors.js, seed-services.js, update-specialty-slugs.js
public/img/doctors/<id>/, public/img/services/<id>/  изображения
dev.db                   SQLite-база (коммитится, данные тестовые)
```

Алиас `@/*` указывает на корень проекта (см. [`jsconfig.json`](jsconfig.json:3)).

## Слой данных

Доступ к базе централизован, SQL дедуплицирован и вынесен из страниц.

- **[`lib/db.js`](lib/db.js:1)** — единственная точка открытия соединения. Путь к БД берётся из
  переменной окружения `DATABASE_PATH`, по умолчанию — `dev.db` в корне. Так как `better-sqlite3`
  синхронный, соединение держится открытым и кэшируется в `globalThis.__nextClinicDb`: это защищает
  от повторного открытия дескриптора при HMR в dev-режиме.
- **[`lib/repositories/doctors.js`](lib/repositories/doctors.js:1)** и
  **[`lib/repositories/services.js`](lib/repositories/services.js:1)** — репозитории с функциями
  выборки (`getDoctors`, `getDoctorBySlug`, `countDoctors`, `getDoctorPrices`, `searchDoctors`,
  `countSearchDoctors` и аналоги для услуг). «Большой» SQL собран здесь в одном месте, в том числе
  общий набор колонок `DOCTOR_COLUMNS` (специальности через `GROUP_CONCAT` и минимальная цена
  через подзапрос).

Страницы (`app/doctors/page.js`, `app/doctors/[slug]/page.js`, `app/services/page.js`,
`app/services/[slug]/page.js`, `app/search/page.js`), server actions
(`app/doctors/actions/getDoctors.js`, `app/services/actions/getServices.js`) и
`app/sql-test/page.js` больше не открывают/закрывают БД и не дублируют SQL — они вызывают
функции репозиториев.

## Валидация входных данных

Все недоверенные входные данные нормализуются в единой точке — [`lib/validation.js`](lib/validation.js:1):

- **Поиск.** [`app/search/page.js`](app/search/page.js:1) прогоняет `q` через `normalizeSearchQuery`:
  значение приводится к строке (в `searchParams` массив схлопывается до первого элемента),
  обрезаются пробелы и ограничивается длина. В репозиториях шаблон для `LIKE` собирается через
  `escapeLikePattern`, а запрос выполняется с `ESCAPE '\'`, поэтому `%` и `_` из ввода ищутся
  буквально, а не как SQL-шаблон.
- **Пагинация.** Server actions [`app/doctors/actions/getDoctors.js`](app/doctors/actions/getDoctors.js:1)
  и [`app/services/actions/getServices.js`](app/services/actions/getServices.js:1) принимают
  `offset`/`limit` с клиента и прогоняют их через `normalizePagination`: значения приводятся к
  целым числам, отрицательные отсекаются, `limit` ограничен сверху (нельзя запросить всю таблицу разом).
- **Slug.** Профили [`app/doctors/[slug]/page.js`](app/doctors/[slug]/page.js:1) и
  [`app/services/[slug]/page.js`](app/services/[slug]/page.js:1) приводят параметр маршрута через
  `normalizeSlug`: нестроковый или пустой slug даёт `notFound()`, а не падение запроса.

Все SQL-запросы остаются параметризованными — валидация дополняет, но не заменяет плейсхолдеры.

## Схема базы данных

Таблицы создаются скриптами сидинга (`CREATE TABLE IF NOT EXISTS`):

| Таблица | Колонки | Назначение |
| --- | --- | --- |
| `doctors` | `id`, `name`, `slug` (unique), `career_start_year`, `created_at`, `updated_at` | врачи |
| `specialties` | `id`, `name`, `slug` (unique), `created_at`, `updated_at` | специальности |
| `doctor_specialties` | `doctor_id`, `specialty_id` (составной PK) | M:N врачи ↔ специальности |
| `services` | `id`, `name`, `slug` (unique), `description`, `created_at`, `updated_at` | SEO-страницы услуг |
| `prices` | `id`, `name`, `code`, `price`, `created_at`, `updated_at` | позиции прайс-листа |
| `service_prices` | `service_id`, `price_id` (составной PK) | M:N услуги ↔ прайс-позиции |
| `specialty_prices` | `specialty_id`, `price_id` (составной PK) | M:N специальности ↔ прайс-позиции |

Связи:

- Врач может иметь несколько специальностей (`doctor_specialties`), у специальности много врачей.
- SEO-услуга состоит из набора прайс-позиций (`service_prices`).
- Специальность «умеет» оказывать набор прайс-позиций (`specialty_prices`) — отсюда считается
  минимальная цена приёма врача (`price_from`).
- Цена услуги `price_from` — минимум по её прайс-позициям.

Актуальные объёмы: 32 врача, 25 специальностей, 46 услуг, 53 прайс-позиции.

## Сидирование

- [`data/doctors.js`](data/doctors.js:1) экспортирует `doctorsData`, [`data/services.js`](data/services.js:1) —
  `servicesData` (услуги с вложенными массивами `prices`).
- [`scripts/seed-doctors.js`](scripts/seed-doctors.js:1) создаёт таблицы `doctors`, `specialties`,
  `doctor_specialties`, очищает их и наполняет врачей, специальности и связи.
- [`scripts/seed-services.js`](scripts/seed-services.js:1) создаёт `services`, `prices`,
  `service_prices`, `specialty_prices` и наполняет их. Slug'и услуг генерируются через
  `transliteration`.
- [`scripts/update-specialty-slugs.js`](scripts/update-specialty-slugs.js:1) — вспомогательный
  скрипт пересчёта slug'ов специальностей.
- `npm run seed` запускает два основных скрипта в правильном порядке (врачи → услуги), с кодом 0.
  Дубликат `prices.code` в данных устранён.

## Маршрутизация и типы страниц

| Маршрут | Файл | Тип |
| --- | --- | --- |
| `/` | [`app/page.js`](app/page.js:1) | Static |
| `/doctors` | [`app/doctors/page.js`](app/doctors/page.js:1) | Static |
| `/doctors/[slug]` | [`app/doctors/[slug]/page.js`](app/doctors/[slug]/page.js:1) | SSG (`generateStaticParams`) |
| `/services` | [`app/services/page.js`](app/services/page.js:1) | Static |
| `/services/[slug]` | [`app/services/[slug]/page.js`](app/services/[slug]/page.js:1) | SSG (`generateStaticParams`) |
| `/search` | [`app/search/page.js`](app/search/page.js:1) | Dynamic (ƒ) |
| `/sql-test` | [`app/sql-test/page.js`](app/sql-test/page.js:1) | Static (отладочная) |
| `/sitemap.xml` | [`app/sitemap.js`](app/sitemap.js:1) | Metadata route (на сборке) |
| `/robots.txt` | [`app/robots.js`](app/robots.js:1) | Metadata route (на сборке) |

Профили врача и услуги читают SQLite на этапе сборки через `generateStaticParams` — это осознанное
решение для тестовых данных, страницы отдаются как статика.

## Слой представления

- **Карточки**: [`components/DoctorCard.js`](components/DoctorCard.js:1) и
  [`components/ServiceCard.js`](components/ServiceCard.js:1) показывают фото, имя, специальности/цену
  и ссылку «Подробнее». Название карточки — `<h2>`, единый уровень у врача и услуги.
- **Списки**: [`views/DoctorsList.js`](views/DoctorsList.js:1) и
  [`views/ServicesList.js`](views/ServicesList.js:1) — клиентские компоненты с пагинацией.
  Начальные данные и общее количество приходят из серверных страниц, догрузка идёт через
  server actions (`getDoctors`, `getServices`), кнопка — [`components/LoadMoreButton.js`](components/LoadMoreButton.js:1)
  (сама центрируется и скрывается, когда всё загружено).
- **Профили**: [`views/DoctorProfile.js`](views/DoctorProfile.js:1) и
  [`views/ServiceProfile.js`](views/ServiceProfile.js:1). Прайс-таблица вынесена в общий
  [`views/PriceList.js`](views/PriceList.js:1) и переиспользуется обоими профилями, поэтому разметка
  прайса между врачом и услугой больше не дублируется.
- **Навигация и каркас**: [`layouts/Header.js`](layouts/Header.js:1) (логотип, меню, поиск) и
  [`layouts/Footer.js`](layouts/Footer.js:1) собираются в оболочку `.wrapper` в корневом
  [`app/layout.js`](app/layout.js:1). Хлебные крошки — [`layouts/Breadcrumbs.js`](layouts/Breadcrumbs.js:1)
  + [`components/BreadcrumbsItems.js`](components/BreadcrumbsItems.js:1).
- **Поиск**: [`components/Search.js`](components/Search.js:1) — клиентская форма, ведущая на
  `/search?q=…`; результаты рендерит [`views/SearchResults.js`](views/SearchResults.js:1) —
  клиентский компонент с двумя секциями (врачи и услуги) и раздельной догрузкой через
  server actions. Совпадения в именах и специальностях подсвечивает
  [`components/Highlight.js`](components/Highlight.js:1).

Изображения выводятся через `next/image`: фото карточек в списках грузятся лениво (по умолчанию),
а главные фото на страницах профилей помечены `priority` — они и есть LCP-элемент страницы.

В [`views/DoctorsList.js`](views/DoctorsList.js:1) ширина окна определяется через
`useSyncExternalStore` (без состояния и без SSR-рассинхрона): на широких экранах шаг догрузки
больше, плюс один раз выполняется автоматическая догрузка, защищённая `ref`-флагом. Это убирает
предупреждение ESLint о синхронном `setState` внутри `useEffect`.

## Стили и дизайн-система

[`app/globals.css`](app/globals.css:1) содержит:

- `@import 'tailwindcss'` и блок `@theme` с брейкпоинтом `--breakpoint-xs` и цветовыми токенами
  (`--color-ruby`, `--color-burgundy`, `--color-indigo`, `--color-cream`, `--color-dark`).
- Роли цветов разделены: `--color-indigo` — единый цвет заголовков на всех страницах,
  `--color-dark` — основной текст, `--color-cream` — фон, `--color-ruby` и `--color-burgundy` —
  акцент, ссылки и цены. Отдельного оттенка «navy» в системе нет: раньше заголовки на части
  страниц красились в него, теперь везде используется `indigo`.
- Вторичные цвета заданы семантически, а не «серыми» оттенками Tailwind, и сведены к четырём:
  `--color-muted` (вторичный текст), `--color-faint` (разделители), `--color-surface`
  (приглушённая поверхность) и `--color-line` (границы). Утилиты `gray-*` в разметке не используются.
- Типографические классы `.t1/.t2/.t3`, `.p1/.p2/.p3`, `.a1`, `.btn`, `.btn-solid` и layout-классы
  `.wrapper`, `.page`, `.section`, `.container`, `.link`.
- Каркас страниц приведён к единой схеме из четырёх layout-классов:
  - `.wrapper` — оболочка всего сайта (`flex flex-col w-full min-h-screen`): сверху вниз в ней
    идут `Header`, `main` и `Footer`; собирается один раз в [`app/layout.js`](app/layout.js:1);
  - `.page` — сам `main` (`w-full flex-1`), растягивается на всю высоту оболочки, поэтому футер
    прижат к низу;
  - `.section` — обёртка каждого View и самостоятельного блока страницы, задаёт единые
    вертикальные отступы (`w-full my-10`);
  - `.container` — ограничивает и центрирует ширину контента внутри секций (`mx-auto px-4`;
    сам класс `container` совпадает со встроенной утилитой Tailwind, которая добавляет
    `max-width` по брейкпоинтам).
- Страницы больше не оборачивают контент в `.wrapper` (это делает корневой layout) и не
  дублируют `.page`: контентные страницы возвращают хлебные крошки и View, а страницы без
  крошек (`/search`, 404, error, loading) — секцию с контейнером.

## SEO и метаданные

Базовые значения (URL сайта, название, описание) вынесены в [`lib/site.js`](lib/site.js:1) —
единый источник для метаданных, sitemap и robots. Базовый URL берётся из `NEXT_PUBLIC_SITE_URL`
с фолбэком на `http://localhost:3000`.

- В [`app/layout.js`](app/layout.js:1) объявлен `export const metadata`: `metadataBase`, `title`
  с шаблоном `%s | Клиника`, `description`, `openGraph` (`locale: ru_RU`).
- Страницы списков (`app/doctors/page.js`, `app/services/page.js`, `app/search/page.js`) задают свои
  `title`/`description`.
- Профили используют `generateMetadata`: имя, описание из специальностей/описания, `openGraph` и
  **canonical**-ссылка (`alternates.canonical`) на собственный URL страницы.
- [`app/sitemap.js`](app/sitemap.js:1) генерирует `sitemap.xml` из тех же данных БД, что и
  `generateStaticParams` профилей: главная, `/doctors`, `/services` и все профили врачей и услуг.
  Страница `/search` в карту не попадает.
- [`app/robots.js`](app/robots.js:1) генерирует `robots.txt`: индексирование разрешено, закрыты
  `/search` и `/sql-test`, указан адрес sitemap. `metadataBase`/canonical строятся от
  `NEXT_PUBLIC_SITE_URL`.

## Обработка ошибок и состояний

- [`app/not-found.js`](app/not-found.js:1) — вёрстанная страница 404.
- [`app/error.js`](app/error.js:1) — клиентский error boundary с кнопкой «Попробовать снова» (`reset`).
- [`app/loading.js`](app/loading.js:1) — индикатор загрузки.
- В `app/doctors/[slug]/page.js` и `app/services/[slug]/page.js` при отсутствии записи вызывается
  `notFound()` из `next/navigation`, поэтому несуществующий slug отдаёт честный HTTP-статус 404.

## Поиск

[`app/search/page.js`](app/search/page.js:1) читает `q` из `searchParams` (нормализация через
`normalizeSearchQuery`), получает первую страницу результатов и **общее число** совпадений:
`searchDoctors`/`countSearchDoctors` и `searchServices`/`countSearchServices`. Дальше рендерится
[`views/SearchResults.js`](views/SearchResults.js:1): врачи и услуги показываются отдельными
секциями, и каждая секция догружается кнопкой «Показать ещё» через server actions
[`app/search/actions/searchDoctors.js`](app/search/actions/searchDoctors.js:1) и
[`app/search/actions/searchServices.js`](app/search/actions/searchServices.js:1)
(`offset`/`limit` проходят `normalizePagination`).

Поиск идёт не только по названию:

- **Врачи** — по имени и по названию любой специальности (через `EXISTS` по `doctor_specialties`).
- **Услуги** — по названию, описанию и **коду** входящих в услугу прайс-позиций (`prices.code`).

Результаты сортируются **по релевантности**, а не по `id`: точное совпадение имени → совпадение
с начала → вхождение внутри → совпадение по специальности/коду/описанию. Ничья разрешается
именем и `id`, поэтому порядок стабилен при постраничной догрузке. Спецсимволы `%`/`_` в запросе
экранируются (см. «Валидация входных данных»), подсветку найденного выполняет
[`components/Highlight.js`](components/Highlight.js:1).

## Переменные окружения

| Переменная | Назначение | Значение по умолчанию |
| --- | --- | --- |
| `DATABASE_PATH` | путь к файлу SQLite | `dev.db` в корне проекта |
| `NEXT_PUBLIC_SITE_URL` | базовый URL сайта для метаданных | `http://localhost:3000` |
