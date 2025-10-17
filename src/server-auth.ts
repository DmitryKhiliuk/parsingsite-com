// Конфигурация NextAuth для Keycloak
import { getServerSession } from 'next-auth'
import type { NextAuthOptions } from 'next-auth'
import KeycloakProvider from 'next-auth/providers/keycloak'

// Кэш для результатов проверки токена (чтобы не проверять каждый раз)
const tokenValidationCache = new Map<string, { valid: boolean; timestamp: number }>()
const CACHE_TTL = 5000 // 5 секунд

async function refreshAccessToken(token: any) {
  try {
    const issuer = process.env.AUTH_KEYCLOAK_ISSUER!
    const tokenEndpoint = `${issuer.replace(/\/$/, '')}/protocol/openid-connect/token`

    const body = new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: process.env.AUTH_KEYCLOAK_ID!,
      client_secret: process.env.AUTH_KEYCLOAK_SECRET!,
      refresh_token: token.refreshToken as string,
    })

    const response = await fetch(tokenEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })

    if (!response.ok) {
      throw new Error(`Failed to refresh token: ${response.status} ${response.statusText}`)
    }

    const refreshed = await response.json()

    return {
      ...token,
      accessToken: refreshed.access_token,
      // expires_in в секундах, а также может прийти expires_at (секунды эпохи)
      accessTokenExpires: Date.now() + (refreshed.expires_in ?? 0) * 1000,
      refreshToken: refreshed.refresh_token ?? token.refreshToken,
      error: undefined,
    }
  } catch (e) {
    console.error('Keycloak token refresh error', e)
    return {
      ...token,
      error: 'RefreshAccessTokenError',
    }
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    KeycloakProvider({
      clientId: process.env.AUTH_KEYCLOAK_ID!,
      clientSecret: process.env.AUTH_KEYCLOAK_SECRET!,
      issuer: process.env.AUTH_KEYCLOAK_ISSUER!,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  debug: process.env.NODE_ENV !== 'production',
  //trustHost: true,
  events: {
    async signOut({ token }) {
      // При выходе из NextAuth пытаемся также разлогинить в Keycloak
      if (token?.idToken) {
        try {
          const issuer = process.env.AUTH_KEYCLOAK_ISSUER!
          const logoutUrl = `${issuer.replace(/\/$/, '')}/protocol/openid-connect/logout`

          const params = new URLSearchParams({
            id_token_hint: token.idToken as string,
            post_logout_redirect_uri: process.env.NEXTAUTH_URL || 'http://localhost:3000',
          })

          await fetch(`${logoutUrl}?${params.toString()}`, { method: 'GET' })
        } catch (error) {
          console.error('Error logging out from Keycloak:', error)
        }
      }
    },
  },
  callbacks: {
    async jwt({ token, account }) {
      // Первичный логин: сохраняем токены
      if (account) {
        const anyAcc = account as any
        return {
          ...token,
          accessToken: anyAcc.access_token as string | undefined,
          refreshToken: anyAcc.refresh_token as string | undefined,
          idToken: anyAcc.id_token as string | undefined,
          accessTokenExpires: (anyAcc.expires_at ? anyAcc.expires_at * 1000 : Date.now() + 60 * 60 * 1000) as number,
          error: undefined,
        }
      }

      // Если токен ещё не истёк, возвращаем как есть
      if (token.accessTokenExpires && Date.now() < (token.accessTokenExpires as number) - 60_000) {
        return token
      }

      // Иначе пытаемся обновить
      return await refreshAccessToken(token)
    },
    async session({ session, token }) {
      // Проверяем ошибки в токене
      if ((token as any).error === 'RefreshAccessTokenError') {
        // Возвращаем сессию с ошибкой вместо выбрасывания исключения
        return { ...session, error: 'RefreshAccessTokenError', user: null } as any
      }

      // Проверка валидности токена в Keycloak с кэшированием
      if (token.accessToken) {
        const tokenKey = token.accessToken as string
        const cached = tokenValidationCache.get(tokenKey)
        const now = Date.now()

        // Используем кэш если он свежий (не старше 5 секунд)
        if (cached && (now - cached.timestamp) < CACHE_TTL) {
          if (!cached.valid) {
            console.log('[Session] Token invalid (from cache)')
            // Возвращаем сессию с ошибкой
            return { ...session, error: 'TokenInvalidInKeycloak', user: null } as any
          }
          // Кэш валиден - используем его
        } else {
          // Кэш устарел или нет - проверяем в Keycloak
          try {
            const issuer = process.env.AUTH_KEYCLOAK_ISSUER
            if (issuer) {
              const userInfoUrl = `${issuer.replace(/\/$/, '')}/protocol/openid-connect/userinfo`
              const response = await fetch(userInfoUrl, {
                headers: {
                  'Authorization': `Bearer ${tokenKey}`
                },
                cache: 'no-store'
              })

              if (!response.ok) {
                console.log('[Session] Token invalid in Keycloak')
                // Кэшируем результат
                tokenValidationCache.set(tokenKey, { valid: false, timestamp: now })
                // Возвращаем сессию с ошибкой
                return { ...session, error: 'TokenInvalidInKeycloak', user: null } as any
              }

              // Токен валиден - кэшируем результат
              tokenValidationCache.set(tokenKey, { valid: true, timestamp: now })
            }
          } catch (error) {
            console.error('[Session] Keycloak validation error:', error)
            // Возвращаем сессию с ошибкой
            return { ...session, error: 'KeycloakValidationError', user: null } as any
          }
        }
      }

      // Безопасно дополняем сессию данными
      if (session.user) {
        session.user.id = token.sub ?? undefined
      }
      ;(session as any).accessToken = (token as any).accessToken as string | undefined
      ;(session as any).error = (token as any).error as string | undefined

      return session
    },
    async redirect({ url, baseUrl }) {
      try {
        const to = new URL(url, baseUrl)
        if (to.origin === baseUrl) {
          // Разрешаем любые относительные/локальные редиректы
          return to.toString()
        }
      } catch {
        // ignore
      }
      // На внешний домен не отправляем — возвращаемся на базовый URL
      return baseUrl
    },
  },
}

export const getServerAuthSession = () => getServerSession(authOptions)
