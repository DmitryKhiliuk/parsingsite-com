'use client'

import { useEffect } from 'react'
import { signOut } from 'next-auth/react'

export default function LogoutPage() {
  useEffect(() => {
    const performLogout = async () => {
      try {
        // Сначала удаляем локальную сессию NextAuth
        await signOut({ redirect: false })

        // Затем вызываем Keycloak logout через iframe (чтобы передать cookies)
        const issuer = process.env.NEXT_PUBLIC_KEYCLOAK_ISSUER || 'https://keycloak.parsingsite.ru/realms/parsingsite'
        const logoutUrl = `${issuer.replace(/\/$/, '')}/protocol/openid-connect/logout?post_logout_redirect_uri=${encodeURIComponent(window.location.origin + '/')}`

        // Создаем скрытый iframe для logout из Keycloak
        const iframe = document.createElement('iframe')
        iframe.style.display = 'none'
        iframe.src = logoutUrl
        document.body.appendChild(iframe)

        // Через 1 секунду редиректим на главную
        setTimeout(() => {
          window.location.href = '/'
        }, 1000)
      } catch (error) {
        console.error('Logout error:', error)
        // В случае ошибки всё равно идём на главную
        window.location.href = '/'
      }
    }

    performLogout()
  }, [])

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontFamily: 'sans-serif'
    }}>
      <div>Выход из системы...</div>
    </div>
  )
}

