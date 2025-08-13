import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const { pathname, searchParams } = request.nextUrl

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

    // Удаляем query параметры с любых конечных URL
    /*const endpointPaths = [
        '/blog/categories/iskusstvennyj-intelekt',
        '/blog/categories/napolnenie',
        '/blog/categories/all',
        '/product/parser-es-auto-ru',
        '/product/parser-kazanexpress-ru',
        '/product/parsing-deal-by',
        '/product/parser-ecoyurus-ru',
        '/product/parser-kvt-su',
        '/product/parser-dok-ua'
    ]

    if (endpointPaths.includes(pathname) && searchParams.toString()) {
        return redirectWithoutQuery(pathname)
    }*/

    // Проверка cookie
    /*const hasCookie = request.cookies.has('pstoken')
    if (!hasCookie) {
        return NextResponse.redirect(new URL('/auth', request.url))
    }

    // Сохраняем referer в cookie
    const referer = request.headers.get('referer')
    const response = NextResponse.next()
    if (referer) {
        response.cookies.set('previous-url', referer)
    }
    return response*/
}

export const config = {
    matcher: [
        '/private/:path*',
        '/catalogSearch/:path*',
        '/blog/tags/:path*',
        '/blog/categories/:path*',

    ],
}
