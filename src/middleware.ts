import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
    const { pathname, searchParams } = request.nextUrl

    // Защита приватных маршрутов
    if (pathname.startsWith('/private')) {
        const secret = process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET
        const token = await getToken({ req: request, secret })

        // Если токена нет или есть ошибка (например, RefreshAccessTokenError)
        if (!token || (token as any).error === 'RefreshAccessTokenError') {
            const signInUrl = new URL('/api/auth/signin', request.url)
            signInUrl.searchParams.set('callbackUrl', request.nextUrl.toString())
            return NextResponse.redirect(signInUrl)
        }
    }

    // Функция для создания редиректа без query параметров
    const redirectWithoutQuery = (destination: string) => {
        const redirectUrl = new URL(destination, request.url)
        redirectUrl.search = ''
        return NextResponse.redirect(redirectUrl, 308)
    }

    // Редирект для конкретного пути с query
    if (
        pathname === '/catalogSearch/443' &&
        searchParams.get('type') === 'tags' &&
        searchParams.get('category') === 'Боксы' &&
        searchParams.get('categoryId') === '118'
    ) {
        return redirectWithoutQuery('/product/parser-es-auto-ru')
    }

    // Новые редиректы
    if (
        pathname === '/catalogSearch/1248' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Маркетплейсы' &&
        searchParams.get('categoryId') === '83'
    ) {
        return redirectWithoutQuery('/product/parser-kazanexpress-ru')
    }

    if (
        pathname === '/catalogSearch/1164' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Базы компаний' &&
        searchParams.get('categoryId') === '61'
    ) {
        return redirectWithoutQuery('/product/parsing-deal-by')
    }

    if (
        pathname === '/catalogSearch/1243' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Производители' &&
        searchParams.get('categoryId') === '70'
    ) {
        return redirectWithoutQuery('/product/parser-ecoyurus-ru')
    }

    if (
        pathname === '/catalogSearch/964' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Производители' &&
        searchParams.get('categoryId') === '70'
    ) {
        return redirectWithoutQuery('/product/parser-kvt-su')
    }

    // Редиректы для блога с query параметрами
    if (
        pathname === '/blog/tags/268' &&
        searchParams.get('per_page') === '9'
    ) {
        return redirectWithoutQuery('/product/parser-kvt-su')
    }

    if (
        pathname === '/blog/categories/267' &&
        searchParams.get('per_page') === '9'
    ) {
        return redirectWithoutQuery('/product/parser-kvt-su')
    }

    if (
        pathname === '/blog/categories/233' &&
        searchParams.get('per_page') === '9'
    ) {
        return redirectWithoutQuery('/blog/categories/napolnenie')
    }

    if (
        pathname === '/blog/1917' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Все категории' &&
        searchParams.get('categoryId') === 'all'
    ) {
        return redirectWithoutQuery('/blog/categories/all')
    }

    if (
        pathname === '/blog/categories/261' &&
        searchParams.get('per_page') === '9'
    ) {
        return redirectWithoutQuery('/blog/categories/iskusstvennyj-intelekt')
    }

    if (
        pathname === '/catalogSearch/281' &&
        searchParams.get('type') === 'undefined' &&
        searchParams.get('category') === 'undefined' &&
        searchParams.get('categoryId') === 'undefined'
    ) {
        return redirectWithoutQuery('/product/parser-dok-ua')
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        '/private/:path*',
        '/catalogSearch/:path*',
        '/blog/tags/:path*',
        '/blog/categories/:path*',

    ],
}
