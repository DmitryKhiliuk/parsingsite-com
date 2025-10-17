'use client'

import { useEffect, useRef, useCallback } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { usePathname } from 'next/navigation'

export function PrivatePageValidator() {
  const { data: session, status } = useSession()
  const pathname = usePathname()
  const isLoggingOutRef = useRef(false)
  const lastCheckRef = useRef<number>(0)

  const performLogout = useCallback(async () => {
    if (isLoggingOutRef.current) return
    isLoggingOutRef.current = true
    console.log('[Private] Session invalid, logging out')

    await signOut({ redirect: false })
    window.location.href = '/'
  }, [])

  const checkSession = useCallback(async () => {
    if (isLoggingOutRef.current) return
    if (status !== 'authenticated') return
    if (!pathname?.startsWith('/private')) return

    // Проверяем не чаще раза в 3 секунды
    const now = Date.now()
    if (now - lastCheckRef.current < 3000) return
    lastCheckRef.current = now

    try {
      // Просто обновляем сессию - session callback в server-auth проверит токен
      const response = await fetch('/api/auth/session', {
        cache: 'no-store'
      })

      if (response.ok) {
        const sessionData = await response.json()
        if (sessionData.error) {
          await performLogout()
        }
      }
    } catch (error) {
      console.error('[Private] Session check error:', error)
    }
  }, [status, pathname, performLogout])

  // Проверка ошибок в сессии
  useEffect(() => {
    if (pathname?.startsWith('/private') && session && (session as any).error) {
      console.log('[Private] Session error detected:', (session as any).error)
      performLogout()
    }
  }, [session, pathname, performLogout])

  // Проверка при изменении pathname (переход между страницами)
  useEffect(() => {
    if (!pathname?.startsWith('/private')) return
    if (status !== 'authenticated' || isLoggingOutRef.current) return

    console.log('[Private] Page changed to:', pathname)
    checkSession()
  }, [pathname, status, checkSession])

  // Проверка при фокусе и клике на private страницах
  useEffect(() => {
    if (!pathname?.startsWith('/private')) return

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && status === 'authenticated') {
        console.log('[Private] Tab focused, checking session')
        checkSession()
      }
    }

    const handleClick = () => {
      if (status === 'authenticated') {
        checkSession()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    document.addEventListener('click', handleClick, { passive: true, once: true })

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      document.removeEventListener('click', handleClick)
    }
  }, [pathname, status, checkSession])

  return null
}
