# Обзор проекта next-clinic

Незаконченное Next.js 16 (App Router) приложение «клиника» на SQLite (better-sqlite3) + Tailwind v4.
Разбор проблем по категориям: что сломано сейчас, что мешает продакшену и что просто не доделано.

## 🔴 Критичные проблемы (ломают работу прямо сейчас)

**1. Отсутствует папка `data/` — скрипты сидирования не запускаются**

`package.json` объявляет `"seed": "node scripts/add-new-doctors.js"`, но файла `scripts/add-new-doctors.js` нет.
Оба реальных скрипта импортируют отсутствующие модули:

- `scripts/seed-doctors.js` → `../data/doctors.js`
- `scripts/seed-services.js` → `../data/services.js`

Папки `data/` в репозитории нет вообще. То есть **базу нельзя пересоздать** — при потере `dev.db` проект не восстановить.

**2. `dev.db` закоммичен в git**

`dev.db` отслеживается git (подтверждено `git ls-files`), при этом не в `.gitignore`.
Бинарная БД в репозитории — источник конфликтов и утечек данных; её нужно генерировать скриптами.

**3. ESLint падает с ошибкой (не только warnings)**

`npm run lint` завершается с кодом 1 из-за `views/DoctorsList.js:30` — `react-hooks/set-state-in-effect`:
синхронный `loadMore(3)` внутри `useEffect`. Плюс warning про missing deps. Это блокирует CI.

**4. Битый CSS для view-transitions**

В `app/globals.css` селекторы написаны как regex (`::view-transition-old(image-\d +)`),
но CSS не поддерживает regex в селекторах. Эти правила никогда не применяются — анимации по сути не настроены.

**5. Опечатка в классах Tailwind**

В `components/Search.js` — `className="cursor:pointer ..."` вместо `cursor-pointer`. Невалидный класс.

## 🟠 Проблемы архитектуры / продакшена

**6. Открытие/закрытие БД на каждый запрос**

`new Database(...)` + `db.close()` повторяется в каждой странице и экшене:
`app/services/page.js`, `app/services/[slug]/page.js`, `app/doctors/page.js`,
`app/search/page.js`, в обоих `actions/*.js`. Нет единого модуля доступа к данным,
нет повторного использования соединения, нет кэша. Стоит вынести в `lib/db.js`.

**7. `better-sqlite3` + `generateStaticParams` = проблемы деплоя**

`app/services/[slug]/page.js` и `app/doctors/[slug]/page.js` читают SQLite **на этапе сборки**.
На Vercel (бессерверная среда) нативный модуль и файловая БД работают плохо, а страницы
становятся статикой — новые записи в БД не появятся без ребилда.

**8. Хардкод пути к БД**

`path.join(process.cwd(), 'dev.db')` продублирован везде. Нужен конфиг/переменная окружения.

**9. Дублирование SQL**

Огромный запрос «врачи со специальностями и ценами» скопирован минимум в 4 местах:
`app/doctors/page.js`, `app/doctors/actions/getDoctors.js`, `app/search/page.js`,
`app/doctors/[slug]/page.js`. Нужно вынести в общий репозиторий/слой запросов.

**10. Нет валидации, обработки ошибок, loading/error UI**

Нет `error.js`, `loading.js`, `not-found.js`. Несуществующий slug возвращает голый
`<div>Услуга не найдена</div>` без вёрстки (`app/services/[slug]/page.js`).
Не нужен HTTP-статус 404 — сейчас это 200.

## 🟡 SEO и качество

**11. Нет никаких метаданных.**

В `app/layout.js` отсутствует `export const metadata` (title, description, openGraph).
Для клиники это критично. Нет `metadata` в страницах-профилях (врач/услуга),
нет `sitemap.js`, `robots.js`, canonical.

**12. Производительность картинок.**

Везде `<img>` вместо `next/image` (5 warning'ов ESLint), при этом **всем** карточкам
проставлены `loading="eager"` + `fetchPriority="high"`
(`components/DoctorCard.js`, `components/ServiceCard.js`) — это вредит LCP, а не помогает.

**13. Незавершённый поиск.**

`app/search/page.js` — `LIKE '%...%'` без экранирования `%`/`_`, без пагинации,
без подсветки; ищет только по `name`, не по специальностям/коду. Плюс `ORDER BY d.id`
вместо релевантности.

**14. Отладочная страница в продакшене.**

`app/sql-test/page.js` — «🧪 SQL Тестирование» с дампами таблиц, доступна всем.
Нужно удалить или закрыть.

## 🟢 Мелочи и недоделки

- Неиспользуемые импорты `Link` в `views/ServiceProfile.js` и `views/DoctorProfile.js`.
- Дубликат кода прайса: `views/ServiceProfile.js` и `views/DoctorProfile.js` почти
  идентичны — стоит объединить в один компонент.
- `views/ServicesList.js` и `views/DoctorsList.js` дублируют логику пагинации — общий хук.
- В `views/DoctorsList.js` есть логика «догрузки для широких экранов» с `window.innerWidth`
  — не SSR-безопасно и создаёт лишний ререндер.
- `README.md` — дефолтный от create-next-app, не описывает проект/запуск/сидинг.
- В doctor-запросах `'' AS description` (`app/doctors/[slug]/page.js`) — заглушка,
  значит блок «О враче» не работает.
- В БД дубликат `prices.code` (`B01.029.001` встречается дважды) — нет `UNIQUE` на код.
- `eslint.config.mjs` — дефолт, нет строгих правил.
- Нет тестов, нет CI-конфига.

## Приоритеты, что чинить первым

1. Вернуть/создать `data/*.js` и `scripts/add-new-doctors.js` → сделать сидинг воспроизводимым.
2. Убрать `dev.db` из git, добавить в `.gitignore`.
3. Починить `useEffect` в `DoctorsList` (убрать ошибку линтера).
4. Вынести доступ к БД в `lib/db.js` и общие запросы в слой данных.
5. Добавить `metadata`, `not-found`, `error`, 404-статусы.
6. Починить CSS view-transitions и опечатку `cursor-pointer`.
7. Удалить `sql-test`, добавить SEO (`sitemap`/`robots`).
