'use client';
import {useEffect, useState} from 'react';

type Product = any;

export function useProducts(page: number | string = 1) {
    const [products, setProducts] = useState<Product[] | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [total, setTotal] = useState<number | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError(null);

        fetch(`/api/products?page=${encodeURIComponent(String(page))}`, {signal: controller.signal})
            .then(async (res) => {
                if (!res.ok) {
                    const txt = await res.text();
                    throw new Error(txt || `HTTP ${res.status}`);
                }
                const totalHeader = res.headers.get('X-WP-Total');
                if (totalHeader) setTotal(Number(totalHeader));
                return res.json();
            })
            .then((data) => {
                setProducts(Array.isArray(data) ? data : [data]);
            })
            .catch((err: any) => {
                if (err.name !== 'AbortError') setError(err.message);
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [page]);

    return {products, loading, error, total};
}