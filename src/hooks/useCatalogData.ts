'use client'
import { useEffect, useState } from 'react';

interface Category {
    databaseId: number;
    name: string;
    count: number;
    slug: string;
}

interface Tag {
    databaseId: number;
    name: string;
    count: number;
    slug: string;
    category?: string;
}

interface CatalogData {
    categories: Category[];
    tags: Tag[];
}

interface UseCatalogDataReturn {
    data: CatalogData | null;
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

const CACHE_DURATION = 5 * 60 * 1000; // 5 минут

/**
 * Hook для получения данных каталога с кэшированием
 * Переиспользует данные из sessionStorage между компонентами
 */
export const useCatalogData = (): UseCatalogDataReturn => {
    const [data, setData] = useState<CatalogData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async (skipCache = false) => {
        if (typeof window === 'undefined') return;

        setLoading(true);
        setError(null);

        // Проверяем кэш
        if (!skipCache) {
            const cachedData = sessionStorage.getItem('catalogData');
            const cachedTimestamp = sessionStorage.getItem('catalogDataTimestamp');
            const now = Date.now();

            if (cachedData && cachedTimestamp && (now - parseInt(cachedTimestamp)) < CACHE_DURATION) {
                try {
                    const parsedData = JSON.parse(cachedData);
                    setData(parsedData);
                    setLoading(false);
                    return;
                } catch (e) {
                    sessionStorage.removeItem('catalogData');
                    sessionStorage.removeItem('catalogDataTimestamp');
                }
            }
        }

        // Загружаем данные
        try {
            const res = await fetch('/api/catalog', {
                cache: skipCache ? 'no-cache' : 'force-cache',
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const result = await res.json();
            setData(result);

            // Сохраняем в кэш
            const now = Date.now();
            sessionStorage.setItem('catalogData', JSON.stringify(result));
            sessionStorage.setItem('catalogDataTimestamp', now.toString());
        } catch (err) {
            console.error('Error loading catalog data:', err);
            setError('Не удалось загрузить данные');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const refetch = () => {
        fetchData(true);
    };

    return { data, loading, error, refetch };
};

/**
 * Hook для получения только категорий
 */
export const useCatalogCategories = () => {
    const { data, loading, error, refetch } = useCatalogData();
    return {
        categories: data?.categories || [],
        loading,
        error,
        refetch
    };
};

/**
 * Hook для получения только тегов
 */
export const useCatalogTags = () => {
    const { data, loading, error, refetch } = useCatalogData();
    return {
        tags: data?.tags || [],
        loading,
        error,
        refetch
    };
};

