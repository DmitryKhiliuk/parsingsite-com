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

