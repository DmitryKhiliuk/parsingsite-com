import { NextResponse } from 'next/server';
import { oauth } from "@/utils/oauth";
import { WP } from "@/const/routes";

// Кэш для данных кейсов
let cachedData: {
    categories: any[];
    timestamp: number;
} | null = null;

// Promise для предотвращения параллельных запросов
let fetchPromise: Promise<any> | null = null;

const CACHE_DURATION = 5 * 60 * 1000; // 5 минут

async function getCasesData() {
    const url = `${WP}/cases?acf_format=standard`;

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"
        },
        method: "GET",
        next: { revalidate: 300 } // кэш на 5 минут
    });

    return response.json();
}

function processCasesData(data: any) {
    const arr: any[] = Object.values(data[0].acf.cases);

    // Строим карту категорий
    const categoryMap = new Map<
        string,
        { count: number; name: string; slug: string; subMap: Map<string, any> }
    >();

    for (const item of arr) {
        const category = item.category;
        const subCategory = category?.subCategory;

        // Ищем категорию
        let cat = categoryMap.get(category.slug);

        if (!cat) {
            cat = {
                name: category.name,
                slug: category.slug,
                count: 0,
                subMap: new Map<string, any>()
            };
            categoryMap.set(category.slug, cat);
        }

        cat.count++;

        // Если есть валидная подкатегория
        if (subCategory?.slug && subCategory?.name) {
            let subCat = cat.subMap.get(subCategory.slug);

            if (!subCat) {
                subCat = {
                    name: subCategory.name,
                    slug: subCategory.slug,
                    count: 0
                };
                cat.subMap.set(subCategory.slug, subCat);
            }

            subCat.count++;
        }
    }

    // Преобразуем Map в массив
    return Array.from(categoryMap.values()).map((cat) => ({
        name: cat.name,
        slug: cat.slug,
        count: cat.count,
        subCategories: Array.from(cat.subMap.values())
    }));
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
                const data = await getCasesData();
                const categories = processCasesData(data);

                // Обновляем кэш
                cachedData = {
                    categories,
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
        console.error('Error fetching cases data:', error);

        // Если есть старый кэш, возвращаем его даже если он устарел
        if (cachedData) {
            return NextResponse.json(cachedData, {
                headers: {
                    'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
                },
            });
        }

        return NextResponse.json(
            { error: 'Failed to fetch cases data' },
            { status: 500 }
        );
    }
}

