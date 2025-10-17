import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

// Endpoint для проверки валидности токена в Keycloak
export async function GET(req: NextRequest) {
  try {
    const secret = process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET
    const token = await getToken({ req, secret })

    if (!token || !token.accessToken) {
      return NextResponse.json({ valid: false }, { status: 401 })
    }

    // Проверяем токен через userinfo endpoint Keycloak
    const issuer = process.env.AUTH_KEYCLOAK_ISSUER
    if (!issuer) {
      return NextResponse.json({ valid: false }, { status: 500 })
    }

    const userInfoUrl = `${issuer.replace(/\/$/, '')}/protocol/openid-connect/userinfo`

    const response = await fetch(userInfoUrl, {
      headers: {
        'Authorization': `Bearer ${token.accessToken}`
      }
    })

    if (!response.ok) {
      // Токен невалиден в Keycloak - сессия была завершена
      console.log('Token invalid in Keycloak, status:', response.status)
      return NextResponse.json({ valid: false }, { status: 401 })
    }

    // Токен валиден
    return NextResponse.json({ valid: true }, { status: 200 })
  } catch (error) {
    console.error('Token validation error:', error)
    return NextResponse.json({ valid: false }, { status: 500 })
  }
}
