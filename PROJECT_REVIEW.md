# Обзор проекта next-clinic

Незаконченное Next.js 16 (App Router) приложение «клиника» на SQLite (better-sqlite3) + Tailwind v4.
Разбор проблем по категориям: что сломано сейчас, что мешает продакшену и что просто не доделано.

## ✅ Выполнено

- **Папка `data/` восстановлена, сидинг работает.** `data/doctors.js` и `data/services.js`
  на месте, экспорты приведены к `doctorsData` / `servicesData`, в услуги добавлены массивы
  `prices`. Оба скрипта (`scripts/seed-doctors.js`, `scripts/seed-services.js`) проходят
  с кодом 0, счётчики совпадают с исходной БД (46 услуг, 53 прайса, 32 врача, 25 специальностей).
- **`npm run seed` починен.** `package.json` больше не ссылается на отсутствующий
  `scripts/add-new-doctors.js`; команда запускает оба существующих скрипта в правильном
  порядке: `node scripts/seed-doctors.js && node scripts/seed-services.js`. `npm run seed`
  проходит с кодом 0, счётчики таблиц совпадают (32 врача, 25 специальностей, 46 услуг, 53 прайса).
- **`dev.db` в git — не проблема.** Данные тестовые, БД коммитится осознанно.
- **Дубликат `prices.code` устранён.** В БД больше нет повторяющихся кодов.
- **Ошибка ESLint устранена.** `views/DoctorsList.js` больше не вызывает `setState`
  синхронно внутри `useEffect`: `step` вычисляется через `useSyncExternalStore` (без
  состояния и без SSR-рассинхрона), а «догрузка для широких экранов» обновляет состояние
  асинхронно и защищена `ref`-флагом. `npm run lint` завершается с кодом 0 (остались
  только warning'и про `<img>` — см. п. 10).

## 🔴 Критичные проблемы (ломают работу прямо сейчас)

**1. Битый CSS для view-transitions**

В `app/globals.css` селекторы написаны как regex (`::view-transition-old(image-\d +)`),
но CSS не поддерживает regex в селекторах. Эти правила никогда не применяются — анимации по сути не настроены.

**2. Опечатка в классах Tailwind**

В `components/Search.js` — `className="cursor:pointer ..."` вместо `cursor-pointer`. Невалидный класс.

## 🟠 Проблемы архитектуры / продакшена

**3. Открытие/закрытие БД на каждый запрос**

`new Database(...)` + `db.close()` повторяется в каждой странице и экшене:
`app/services/page.js`, `app/services/[slug]/page.js`, `app/doctors/page.js`,
`app/search/page.js`, в обоих `actions/*.js`. Нет единого модуля доступа к данным,
нет повторного использования соединения, нет кэша. Стоит вынести в `lib/db.js`.

**4. `better-sqlite3` + `generateStaticParams` = проблемы деплоя**

`app/services/[slug]/page.js` и `app/doctors/[slug]/page.js` читают SQLite **на этапе сборки**.
На Vercel (бессерверная среда) нативный модуль и файловая БД работают плохо, а страницы
становятся статикой — новые записи в БД не появятся без ребилда.

**5. Хардкод пути к БД**

`path.join(process.cwd(), 'dev.db')` продублирован везде. Нужен конфиг/переменная окружения.

**6. Дублирование SQL**

Огромный запрос «врачи со специальностями и ценами» скопирован минимум в 4 местах:
`app/doctors/page.js`, `app/doctors/actions/getDoctors.js`, `app/search/page.js`,
`app/doctors/[slug]/page.js`. Нужно вынести в общий репозиторий/слой запросов.

**7. Нет валидации, обработки ошибок, loading/error UI**

Нет `error.js`, `loading.js`, `not-found.js`. Несуществующий slug возвращает голый
`<div>Услуга не найдена</div>` без вёрстки (`app/services/[slug]/page.js`).
Не нужен HTTP-статус 404 — сейчас это 200.

## 🟡 SEO и качество

**8. Нет никаких метаданных.**

В `app/layout.js` отсутствует `export const metadata` (title, description, openGraph).
Для клиники это критично. Нет `metadata` в страницах-профилях (врач/услуга),
нет `sitemap.js`, `robots.js`, canonical.

**9. Производительность картинок.**

Везде `<img>` вместо `next/image` (5 warning'ов ESLint), при этом **всем** карточкам
проставлены `loading="eager"` + `fetchPriority="high"`
(`components/DoctorCard.js`, `components/ServiceCard.js`) — это вредит LCP, а не помогает.

**10. Незавершённый поиск.**

`app/search/page.js` — `LIKE '%...%'` без экранирования `%`/`_`, без пагинации,
без подсветки; ищет только по `name`, не по специальностям/коду. Плюс `ORDER BY d.id`
вместо релевантности.

**11. Отладочная страница в продакшене.**

`app/sql-test/page.js` — «🧪 SQL Тестирование» с дампами таблиц, доступна всем.
Нужно удалить или закрыть.

## 🟢 Мелочи и недоделки

- Неиспользуемые импорты `Link` в `views/ServiceProfile.js` и `views/DoctorProfile.js`.
- Дубликат кода прайса: `views/ServiceProfile.js` и `views/DoctorProfile.js` почти
  идентичны — стоит объединить в один компонент.
- `views/ServicesList.js` и `views/DoctorsList.js` дублируют логику пагинации — общий хук.
- `README.md` — дефолтный от create-next-app, не описывает проект/запуск/сидинг.
- В doctor-запросах `'' AS description` (`app/doctors/[slug]/page.js`) — заглушка,
  значит блок «О враче» не работает.
- `eslint.config.mjs` — дефолт, нет строгих правил.
- Нет тестов, нет CI-конфига.

## Приоритеты, что чинить первым

1. Вынести доступ к БД в `lib/db.js` и общие запросы в слой данных.
2. Добавить `metadata`, `not-found`, `error`, 404-статусы.
3. Починить CSS view-transitions и опечатку `cursor-pointer`.
4. Удалить `sql-test`, добавить SEO (`sitemap`/`robots`).
