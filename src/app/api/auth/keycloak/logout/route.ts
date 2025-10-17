import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function GET(req: NextRequest) {
  try {
    const issuer = process.env.AUTH_KEYCLOAK_ISSUER
    const secret = process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET
    const token = await getToken({ req, secret })

    // Если есть Keycloak и токен, пытаемся разлогинить в Keycloak
    if (issuer && token?.idToken) {
      try {
        const logoutUrl = new URL(`${issuer.replace(/\/$/, '')}/protocol/openid-connect/logout`)
        const origin = req.nextUrl.origin

        logoutUrl.searchParams.set('post_logout_redirect_uri', `${origin}/`)
        logoutUrl.searchParams.set('id_token_hint', token.idToken as string)

        // Пытаемся вызвать logout асинхронно (не блокируя редирект)
        fetch(logoutUrl.toString(), { method: 'GET' }).catch(err => {
          console.error('Keycloak logout failed:', err)
        })
      } catch (error) {
        console.error('Error preparing Keycloak logout:', error)
      }
    }

    // В любом случае редиректим на NextAuth signout для удаления локальной сессии
    return NextResponse.redirect(new URL('/api/auth/signout?callbackUrl=/', req.url))
  } catch (error) {
    console.error('Logout error:', error)
    // В случае любой ошибки всё равно пытаемся разлогинить локально
    return NextResponse.redirect(new URL('/api/auth/signout?callbackUrl=/', req.url))
  }
}
