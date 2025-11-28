"use client";

import Link from "next/link";
import { Edit } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";

export default function ProductsListPage() {
    const { products, loading } = useProducts();

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 600 }}>Produtos</h1>
                <Link href="/backoffice/products/new" style={{
                    padding: '0.8rem 1.5rem',
                    backgroundColor: 'var(--foreground)',
                    color: 'var(--background)',
                    borderRadius: '4px',
                    textDecoration: 'none',
                    fontSize: '0.9rem'
                }}>
                    Novo Produto
                </Link>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
                    Carregando produtos...
                </div>
            ) : (
                <div style={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ backgroundColor: '#f5f5f5' }}>
                            <tr>
                                <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>Nome</th>
                                <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>Categoria</th>
                                <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>Preço</th>
                                <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>Estoque</th>
                                <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>Visível</th>
                                <th style={{ textAlign: 'center', padding: '1rem', fontSize: '0.85rem', fontWeight: 600 }}>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                    <td style={{ padding: '1rem' }}>{product.name}</td>
                                    <td style={{ padding: '1rem', textTransform: 'capitalize' }}>{product.category}</td>
                                    <td style={{ padding: '1rem' }}>
                                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                                    </td>
                                    <td style={{ padding: '1rem' }}>{product.stockQuantity}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '12px',
                                            fontSize: '0.75rem',
                                            backgroundColor: product.isVisible ? '#e8f5e9' : '#ffebee',
                                            color: product.isVisible ? '#4caf50' : '#c62828'
                                        }}>
                                            {product.isVisible ? 'Sim' : 'Não'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                        <Link href={`/backoffice/products/${product.id}`} style={{ color: 'var(--foreground)' }}>
                                            <Edit size={18} />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
