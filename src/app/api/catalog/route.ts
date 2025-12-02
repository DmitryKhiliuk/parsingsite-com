import { NextResponse } from 'next/server';
import { oauth } from "@/utils/oauth";
import { URL } from "@/const/routes";

// Кэш для данных каталога
let cachedData: {
    categories: any[];
    tags: any[];
    timestamp: number;
} | null = null;

// Promise для предотвращения параллельных запросов
let fetchPromise: Promise<any> | null = null;

const CACHE_DURATION = 5 * 60 * 1000; // 5 минут

async function getCategories() {
    const url = `${URL}/graphql`;

    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"
        },
        method: "POST",
        body: JSON.stringify({
            query: `query ProductsCategories {
                productCategories(where: {hideEmpty: true}, first: 100) {
                    nodes {
                        databaseId
                        name
                        count
                        slug
                       
                    }
                }
            }`
        }),
        next: { revalidate: 300 } // кэш на 5 минут
    });

    const res = await response.json();
    return res.data.productCategories.nodes;
}

async function getTags() {
    const url = `${URL}/graphql`;

    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"
        },
        method: "POST",
        body: JSON.stringify({
            query: `query ProductsTags {
                productTags(first: 100, where: {hideEmpty: true}) {
                    nodes {
                        name
                        databaseId
                        count
                        slug
                    }
                }
            }`
        }),
        next: { revalidate: 300 } // кэш на 5 минут
    });

    const res = await response.json();
    return res.data.productTags.nodes;
}

export async function GET() {
    try {
        const now = Date.now();

        // Проверяем кэш
        if (cachedData && (now - cachedData.timestamp) < CACHE_DURATION) {
            return NextResponse.json(cachedData, {
                headers: {
                    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
                },
            });
        }

        // Если уже идет запрос, ждем его завершения
        if (fetchPromise) {
            await fetchPromise;
            if (cachedData) {
                return NextResponse.json(cachedData, {
                    headers: {
                        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
                    },
                });
            }
        }

        // Создаем новый запрос
        fetchPromise = (async () => {
            try {
                // Получаем данные параллельно
                const [categories, tagsResp] = await Promise.all([
                    getCategories(),
                    getTags()
                ]);

                const tags = tagsResp.length ? tagsResp.filter((el: any) => el.count !== 0) : [];

                // Обновляем кэш
                cachedData = {
                    categories,
                    tags,
                    timestamp: now
                };

                return cachedData;
            } finally {
                fetchPromise = null;
            }
        })();

        const data = await fetchPromise;

        return NextResponse.json(data, {
            headers: {
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        });
    } catch (error) {
        console.error('Error fetching catalog data:', error);

        // Если есть старый кэш, возвращаем его даже если он устарел
        if (cachedData) {
            return NextResponse.json(cachedData, {
                headers: {
                    'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
                },
            });
        }

        return NextResponse.json(
            { error: 'Failed to fetch catalog data' },
            { status: 500 }
        );
    }
}

