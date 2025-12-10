import {NextResponse} from 'next/server';
import {HOST} from '@/const/routes';
import {PAGE_SIZE} from '@/const/other';
import {oauth} from '@/utils/oauth';

export async function GET(request: Request) {
    try {
        const urlParsed = new URL(request.url);
        const page = urlParsed.searchParams.get('page') || '1';
        const categorySlug = urlParsed.searchParams.get('category_slug') || undefined;

        const params = new URLSearchParams({
            _fields: 'id,name,slug,images,short_description',
            status: 'publish',
            orderby: 'menu_order',
            order: 'asc',
            per_page: String(PAGE_SIZE),
            page: encodeURIComponent(page),
        });

        if (categorySlug) {
            params.set('category_slug', categorySlug);
        }

        const externalUrl = `${HOST}/products?${params.toString()}`;
        const requestData = {url: externalUrl, method: 'GET'};
        const headers = oauth.toHeader(oauth.authorize(requestData));

        const res = await fetch(externalUrl, {
            method: 'GET',
            headers: {
                Authorization: headers['Authorization'],
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        const data = await res.json();
        const total = res.headers.get('X-WP-Total') ?? undefined;

        return NextResponse.json(data, {
            status: res.status,
            headers: total ? {'X-WP-Total': total} : undefined,
        });
    } catch (err: any) {
        return NextResponse.json({error: err?.message ?? 'server error'}, {status: 500});
    }
}