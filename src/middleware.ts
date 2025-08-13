import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const { pathname, searchParams } = request.nextUrl

    // Редирект для конкретного пути с query
    if (
        pathname === '/catalogSearch/443' &&
        searchParams.get('type') === 'tags' &&
        searchParams.get('category') === 'Боксы' &&
        searchParams.get('categoryId') === '118'
    ) {
        return NextResponse.redirect(
            new URL('/product/parser-es-auto-ru', request.url),
            308 // 308 = permanent redirect
        )
    }

    // Новые редиректы
    if (
        pathname === '/catalogSearch/1248' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Маркетплейсы' &&
        searchParams.get('categoryId') === '83'
    ) {
        return NextResponse.redirect(
            new URL('/product/parser-kazanexpress-ru', request.url),
            308
        )
    }

    if (
        pathname === '/catalogSearch/1164' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Базы компаний' &&
        searchParams.get('categoryId') === '61'
    ) {
        return NextResponse.redirect(
            new URL('/product/parsing-deal-by', request.url),
            308
        )
    }

    if (
        pathname === '/catalogSearch/1243' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Производители' &&
        searchParams.get('categoryId') === '70'
    ) {
        return NextResponse.redirect(
            new URL('/product/parser-ecoyurus-ru', request.url),
            308
        )
    }

    if (
        pathname === '/catalogSearch/964' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Производители' &&
        searchParams.get('categoryId') === '70'
    ) {
        return NextResponse.redirect(
            new URL('/product/parser-kvt-su', request.url),
            308
        )
    }

    // Редиректы для блога с query параметрами
    if (
        pathname === '/blog/tags/268' &&
        searchParams.get('per_page') === '9'
    ) {
        return NextResponse.redirect(
            new URL('/product/parser-kvt-su', request.url),
            308
        )
    }

    if (
        pathname === '/blog/categories/267' &&
        searchParams.get('per_page') === '9'
    ) {
        return NextResponse.redirect(
            new URL('/product/parser-kvt-su', request.url),
            308
        )
    }

    if (
        pathname === '/blog/categories/233' &&
        searchParams.get('per_page') === '9'
    ) {
        return NextResponse.redirect(
            new URL('/blog/categories/napolnenie', request.url),
            308
        )
    }

    if (
        pathname === '/blog/1917' &&
        searchParams.get('type') === 'categories' &&
        searchParams.get('category') === 'Все категории' &&
        searchParams.get('categoryId') === 'all'
    ) {
        return NextResponse.redirect(
            new URL('/blog/categories/all', request.url),
            308
        )
    }

    if (
        pathname === '/blog/categories/261' &&
        searchParams.get('per_page') === '9'
    ) {
        return NextResponse.redirect(
            new URL('/blog/categories/iskusstvennyj-intelekt', request.url),
            308
        )
    }

    if (
        pathname === '/catalogSearch/281' &&
        searchParams.get('type') === 'undefined' &&
        searchParams.get('category') === 'undefined' &&
        searchParams.get('categoryId') === 'undefined'
    ) {
        return NextResponse.redirect(
            new URL('/product/parser-dok-ua', request.url),
            308
        )
    }

    // Проверка cookie
    const hasCookie = request.cookies.has('pstoken')
    if (!hasCookie) {
        return NextResponse.redirect(new URL('/auth', request.url))
    }

    // Сохраняем referer в cookie
    const referer = request.headers.get('referer')
    const response = NextResponse.next()
    if (referer) {
        response.cookies.set('previous-url', referer)
    }
    return response
}

export const config = {
    matcher: [
        '/private/:path*',
        '/catalogSearch/:path*',
        '/blog/tags/:path*',
        '/blog/categories/:path*',
    ],
}
