# parsingsite

Веб-приложение для парсинга и мониторинга данных, реализованное на Next.js с TypeScript.

## Основные возможности
- Парсинг данных с различных источников
- Мониторинг цен и товаров
- Генерация sitemap
- Адаптивный интерфейс
- Интеграция с мессенджерами и соцсетями

## Стек технологий
- Next.js
- TypeScript
- Docker
- Sass/SCSS

## Быстрый старт

### Локальный запуск
1. Установите зависимости:
   ```bash
   npm install
   ```
2. Запустите приложение:
   ```bash
   npm run dev
   ```
3. Откройте [http://localhost:3000](http://localhost:3000)

### Запуск через Docker
1. Соберите контейнер:
   ```bash
   docker build -t parsingsite .
   ```
2. Запустите контейнер:
   ```bash
   docker run -p 3000:3000 parsingsite
   ```

Или используйте docker-compose:
   ```bash
   docker-compose up --build
   ```

## Структура проекта
- `src/` — исходный код приложения
- `public/` — статические файлы и медиа
- `components/` — UI-компоненты
- `const/`, `data/`, `requests/`, `styles/`, `types/`, `utils/` — вспомогательные модули
- `Dockerfile`, `docker-compose.yml` — контейнеризация
- `next.config.js`, `tsconfig.json` — конфигурация

## Авторизация через Keycloak

### Переменные окружения (.env.local)
Скопируйте файл `.env.example` в `.env.local` и заполните значения:
- `NEXTAUTH_URL` — базовый публичный URL приложения
  - Локально: `http://localhost:3000`
  - Прод: `https://your-domain.com`
- `NEXTAUTH_SECRET` — длинная случайная строка (32+ символов)
- `AUTH_KEYCLOAK_ISSUER` — URL realm в Keycloak, например:
  - `https://keycloak.example.com/realms/your-realm`
  - (для старых инсталляций): `https://keycloak.example.com/auth/realms/your-realm`
- `AUTH_KEYCLOAK_ID` — Client ID
- `AUTH_KEYCLOAK_SECRET` — Client Secret

### Настройка клиента в Keycloak
В разделе Clients → ваш клиент:
- Valid Redirect URIs:
  - Локально: `http://localhost:3000/api/auth/callback/keycloak`
  - Прод: `https://your-domain.com/api/auth/callback/keycloak`
- Web origins:
  - Локально: `http://localhost:3000`
  - Прод: `https://your-domain.com`
- Client type: Confidential (если используете client secret)
- Standard Flow: Enabled

Важно: redirect_uri должен совпадать в точности (схема, домен, порт). Его формирует NextAuth как `{NEXTAUTH_URL}/api/auth/callback/keycloak`.

### Проверка issuer
Откройте в браузере:
- `{AUTH_KEYCLOAK_ISSUER}/.well-known/openid-configuration`
Если документ не открывается — `AUTH_KEYCLOAK_ISSUER` указан неверно (возможно, требуется префикс `/auth`).

### Диагностика
- Зайдите на `/api/auth/signin/keycloak` и проверьте параметр `redirect_uri` в адресной строке Keycloak — он должен быть равен `{NEXTAUTH_URL}/api/auth/callback/keycloak`.
- В dev-режиме включён `NextAuth debug`, смотрите логи сервера при авторизации.
- После входа редирект идёт на `/private/main` (или на переданный `callbackUrl` с того же домена).
