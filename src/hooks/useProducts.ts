import { useState, useEffect } from 'react';

export interface Product {
    id: string;
    name: string;
    description?: string;
    price: number;
    category: "colares" | "brincos" | "pulseiras" | "aneis" | "conjuntos";
    images: string[];
    stockQuantity: number;
    isVisible: boolean;
}

export interface ProductFilters {
    category?: string;
    visible?: boolean;
    limit?: number;
    offset?: number;
}

export interface ProductsResponse {
    products: Product[];
    pagination: {
        total: number;
        limit: number;
        offset: number;
        hasMore: boolean;
    };
}

export function useProducts(filters?: ProductFilters) {
    const [data, setData] = useState<Product[]>([]);
    const [pagination, setPagination] = useState<ProductsResponse['pagination'] | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError(null);

            const params = new URLSearchParams();
            if (filters?.category) params.append('category', filters.category);
            if (filters?.visible !== undefined) params.append('visible', String(filters.visible));
            if (filters?.limit) params.append('limit', String(filters.limit));
            if (filters?.offset) params.append('offset', String(filters.offset));

            const response = await fetch(`/api/products?${params.toString()}`);

            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }

            const json: ProductsResponse = await response.json();
            setData(json.products);
            setPagination(json.pagination);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Unknown error'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [filters?.category, filters?.visible, filters?.limit, filters?.offset]);

    return {
        products: data,
        pagination,
        loading,
        error,
        refetch: fetchProducts
    };
}
