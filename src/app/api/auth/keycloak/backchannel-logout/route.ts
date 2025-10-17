import { NextRequest, NextResponse } from 'next/server'
import * as jose from 'jose'

// Endpoint для backchannel logout от Keycloak
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const logoutToken = formData.get('logout_token')

    if (!logoutToken || typeof logoutToken !== 'string') {
      console.error('Backchannel logout: missing logout_token')
      return NextResponse.json({ error: 'Missing logout token' }, { status: 400 })
    }

    // Валидируем токен (опционально, но рекомендуется)
    const issuer = process.env.AUTH_KEYCLOAK_ISSUER
    if (issuer) {
      try {
        const JWKS = jose.createRemoteJWKSet(
          new URL(`${issuer.replace(/\/$/, '')}/protocol/openid-connect/certs`)
        )

        const { payload } = await jose.jwtVerify(logoutToken, JWKS, {
          issuer: issuer,
          audience: process.env.AUTH_KEYCLOAK_ID,
        })

        console.log('Backchannel logout received for sub:', payload.sub)

        // Здесь можно дополнительно инвалидировать сессию в базе данных
        // если вы храните сессии на сервере
      } catch (verifyError) {
        console.error('Invalid logout token:', verifyError)
        return NextResponse.json({ error: 'Invalid token' }, { status: 400 })
      }
    }

    // Возвращаем успех
    return new NextResponse(null, { status: 200 })
  } catch (error) {
    console.error('Backchannel logout error:', error)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}

