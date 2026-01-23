import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Переменная берется из .env.local на стороне сервера
        const b24Url = process.env.BTX_API_URL;

        if (!b24Url) {
            console.error("Ошибка: BTX_API_URL не определена в .env");
            return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
        }

        const b24Response = await fetch(b24Url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });

        const result = await b24Response.json();
        return NextResponse.json(result);

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}