import {NextResponse} from 'next/server'
import type {NextRequest} from 'next/server'


export function middleware(request: NextRequest) {
    //let cookie = request.cookies.get('pstoken')
    const hasCookie = request.cookies.has('pstoken')
    if (!hasCookie) {
        return NextResponse.redirect(new URL('/auth', request.url))
    }

    const referer = request.headers.get('referer');
    const response = NextResponse.next();
    if (referer) {
        // Сохраняем в cookies
        response.cookies.set('previous-url', referer);
    }

}


export const config = {
    matcher: '/private/:path*',
}