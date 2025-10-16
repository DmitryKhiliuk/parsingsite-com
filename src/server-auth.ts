// Конфигурация NextAuth для Keycloak
import { getServerSession } from 'next-auth'
import type { NextAuthOptions } from 'next-auth'
import KeycloakProvider from 'next-auth/providers/keycloak'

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
  trustHost: true,
  callbacks: {
    async jwt({ token, account }) {
      // Первичный логин: сохраняем токены
      if (account) {
        const anyAcc = account as any
        return {
          ...token,
          accessToken: anyAcc.access_token as string | undefined,
          refreshToken: anyAcc.refresh_token as string | undefined,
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
      // Безопасно дополняем сессию данными
      if (session.user) {
        session.user.id = token.sub ?? undefined
      }
      ;(session as any).accessToken = (token as any).accessToken as string | undefined
      ;(session as any).error = (token as any).error as string | undefined
      return session
    },
    async redirect({ url, baseUrl }) {
      // Разрешаем переходы только на свой домен и относительные пути
      try {
        const to = new URL(url, baseUrl)
        if (to.origin === baseUrl) {
          return to.toString()
        }
      } catch {
        // если url относительный и сломан парсер — отправим на главную приватной зоны
      }
      return `${baseUrl}/private/main`
    },
  },
}

export const getServerAuthSession = () => getServerSession(authOptions)
