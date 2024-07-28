import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'


export function middleware(request: NextRequest) {
    //let cookie = request.cookies.get('pstoken')
    const hasCookie = request.cookies.has('pstoken')
    if (!hasCookie) {
        return NextResponse.redirect(new URL('/auth', request.url))
    }

}


export const config = {
    matcher: '/private/:path*',
}