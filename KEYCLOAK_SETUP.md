# Настройка Keycloak для синхронизации сессий

## Что было реализовано:

### 1. **Logout из приложения → Logout из Keycloak**
При нажатии кнопки "Выйти" в приложении:
- Сначала удаляется локальная сессия NextAuth
- Затем происходит редирект на Keycloak logout endpoint
- Keycloak завершает сессию и возвращает пользователя на главную страницу

### 2. **Logout из Keycloak → Logout из приложения**
При выходе из Keycloak (через backchannel logout):
- Keycloak отправляет запрос на backchannel-logout endpoint приложения
- Приложение валидирует токен и инвалидирует сессию

### 3. **Проверка токенов**
- Middleware автоматически проверяет валидность токенов
- При истечении токена происходит автоматический refresh
- Если refresh невозможен, пользователь перенаправляется на страницу входа

## Настройки Keycloak:

### В Admin Console вашего клиента (app-client):

#### 1. **Valid Redirect URIs**
Добавьте (если еще не добавлено):
```
http://localhost:3000/*
http://localhost:3000/api/auth/callback/keycloak
```

#### 2. **Valid post logout redirect URIs**
Добавьте (обязательно!):
```
http://localhost:3000/
http://localhost:3000/*
```

**Важно:** Добавьте именно эти два URI. Без этих настроек вы получите ошибку "Неверный uri для переадресации"

#### 3. **Backchannel Logout Settings**
В разделе **Advanced** → **Advanced Settings**:
- **Backchannel Logout URL**: `http://localhost:3000/api/auth/keycloak/backchannel-logout`
- **Backchannel Logout Session Required**: `ON` (включено)
- **Backchannel Logout Revoke Offline Sessions**: `ON` (включено, если нужно)

#### 4. **Front Channel Logout**
В разделе **Advanced** → **Logout Settings**:
- **Front Channel Logout**: можно оставить `OFF`, так как мы используем стандартный OpenID Connect logout

#### 5. **Access Type** (если используется)
Убедитесь, что:
- **Access Type**: `confidential`
- **Standard Flow Enabled**: `ON`
- **Direct Access Grants Enabled**: `ON` (опционально)

## Переменные окружения (.env.local):

Убедитесь, что у вас настроены:
```env
AUTH_KEYCLOAK_ID=app-client
AUTH_KEYCLOAK_SECRET=your-client-secret
AUTH_KEYCLOAK_ISSUER=https://keycloak.parsingsite.ru/realms/parsingsite
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
```

## Как это работает:

### При выходе из приложения:
1. Пользователь нажимает "Выйти"
2. `signOut({ redirect: false })` удаляет локальную сессию
3. Редирект на `/api/auth/keycloak/logout`
4. Этот endpoint вызывает Keycloak logout endpoint с параметрами
5. Keycloak завершает сессию и редиректит на главную

### При выходе из Keycloak:
1. Пользователь выходит из Keycloak (через админку или другое приложение)
2. Keycloak отправляет POST запрос на `/api/auth/keycloak/backchannel-logout`
3. Endpoint получает `logout_token`, валидирует его
4. При следующем запросе к приватным страницам middleware не найдет валидную сессию
5. Пользователь будет перенаправлен на страницу входа

### При истечении токена:
1. Middleware проверяет токен перед доступом к `/private/*`
2. Если токен истек, пытается обновить через refresh token
3. Если refresh не удался, устанавливается ошибка `RefreshAccessTokenError`
4. Middleware перенаправляет на страницу входа

## Тестирование:

### 1. Тест выхода из приложения:
- Авторизуйтесь в приложении
- Нажмите "Выйти"
- Проверьте, что вы разлогинились и в Keycloak (попробуйте зайти на другое приложение с тем же Keycloak)

### 2. Тест выхода из Keycloak:
- Авторизуйтесь в приложении
- Откройте Keycloak Admin Console
- Перейдите в Sessions → найдите свою сессию → завершите её
- Обновите страницу приложения
- Попробуйте зайти на `/private/main` - должен быть редирект на вход

### 3. Тест истечения токена:
- Установите короткий TTL для access token в Keycloak (например, 1 минуту)
- Авторизуйтесь
- Подождите истечения токена
- Попробуйте обновить приватную страницу - должен произойти автоматический refresh

## Для продакшена:

Когда будете деплоить, обновите:
1. В Keycloak настройки клиента - замените `localhost:3000` на ваш домен
2. В `.env` переменные - обновите `NEXTAUTH_URL` на продакшен URL
3. В Keycloak **Backchannel Logout URL** - замените на `https://your-domain.com/api/auth/keycloak/backchannel-logout`
