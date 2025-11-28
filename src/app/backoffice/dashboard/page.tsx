"use client";

import { Package, DollarSign, ShoppingBag, Users } from "lucide-react";
import { useDashboard } from "@/hooks/useDashboard";

export default function Dashboard() {
    const { stats, loading } = useDashboard();

    if (loading) {
        return (
            <div>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '2rem', fontWeight: 600 }}>Dashboard</h1>
                <p style={{ color: '#666' }}>Carregando estatísticas...</p>
            </div>
        );
    }

    if (!stats) {
        return (
            <div>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '2rem', fontWeight: 600 }}>Dashboard</h1>
                <p style={{ color: '#666' }}>Erro ao carregar estatísticas.</p>
            </div>
        );
    }

    const statsCards = [
        {
            title: "Vendas Totais",
            value: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(stats.totalSales),
            icon: DollarSign,
            color: "#4caf50"
        },
        { title: "Pedidos", value: stats.totalOrders.toString(), icon: ShoppingBag, color: "#2196f3" },
        { title: "Produtos", value: stats.totalProducts.toString(), icon: Package, color: "#ff9800" },
        { title: "Clientes", value: stats.totalCustomers.toString(), icon: Users, color: "#9c27b0" },
    ];

    return (
        <div>
            <h1 style={{ fontSize: '1.8rem', marginBottom: '2rem', fontWeight: 600 }}>Dashboard</h1>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '3rem'
            }}>
                {statsCards.map((stat, index) => (
                    <div key={index} style={{
                        backgroundColor: '#fff',
                        padding: '1.5rem',
                        borderRadius: '8px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem'
                    }}>
                        <div style={{
                            padding: '1rem',
                            borderRadius: '50%',
                            backgroundColor: `${stat.color}20`,
                            color: stat.color
                        }}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.2rem' }}>{stat.title}</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Pedidos Recentes</h2>
                {stats.recentOrders.length > 0 ? (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid #eee' }}>
                                <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.85rem', color: '#666' }}>Cliente</th>
                                <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.85rem', color: '#666' }}>Total</th>
                                <th style={{ textAlign: 'left', padding: '0.75rem', fontSize: '0.85rem', color: '#666' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.recentOrders.map((order) => (
                                <tr key={order.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                                    <td style={{ padding: '0.75rem' }}>{order.customer}</td>
                                    <td style={{ padding: '0.75rem' }}>
                                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.total)}
                                    </td>
                                    <td style={{ padding: '0.75rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '12px',
                                            fontSize: '0.75rem',
                                            backgroundColor: order.status === 'Entregue' ? '#e8f5e9' : '#fff3e0',
                                            color: order.status === 'Entregue' ? '#4caf50' : '#ff9800'
                                        }}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p style={{ color: '#888', fontStyle: 'italic' }}>Nenhum pedido recente para exibir.</p>
                )}
            </div>

            <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Vendas por Categoria</h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {Object.entries(stats.salesByCategory).map(([category, value]) => (
                        <div key={category} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ textTransform: 'capitalize' }}>{category}</span>
                            <span style={{ fontWeight: 600 }}>
                                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
