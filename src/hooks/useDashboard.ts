import { useState, useEffect } from 'react';

export interface DashboardStats {
    totalSales: number;
    totalOrders: number;
    totalProducts: number;
    totalCustomers: number;
    recentOrders: Array<{
        id: string;
        customer: string;
        total: number;
        status: string;
    }>;
    salesByCategory: {
        colares: number;
        brincos: number;
        pulseiras: number;
        aneis: number;
        conjuntos: number;
    };
    topProducts: Array<{
        id: string;
        name: string;
        sales: number;
        revenue: number;
    }>;
}

export function useDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchStats = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetch('/api/dashboard/stats');

            if (!response.ok) {
                throw new Error('Failed to fetch dashboard stats');
            }

            const json: DashboardStats = await response.json();
            setStats(json);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Unknown error'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
}
