import {useEffect, useState} from "react";
import {fetchSecondProducts, SecondProduct} from "@/app/api/autoProducts/api";


type UseSecondProductsResult = {
    products: SecondProduct[];
    isLoading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
};

export function useAutoProducts(slug: string | null | undefined): UseSecondProductsResult {
    const [products, setProducts] = useState<SecondProduct[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const load = async () => {
        if (!slug) return;
        setIsLoading(true);
        setError(null);

        try {
            const data = await fetchSecondProducts(slug);
            setProducts(data);
        } catch (e) {
            const message = e instanceof Error ? e.message : "Unknown error";
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [slug]);

    return {
        products,
        isLoading,
        error,
        refetch: load,
    };
}