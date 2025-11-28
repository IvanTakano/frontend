"use client";

import Link from "next/link";
import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";

export default function ShopPage() {
    const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
    const { products, loading } = useProducts({ category: selectedCategory, visible: true });

    const categories = [
        { value: undefined, label: "Todos" },
        { value: "colares", label: "Colares" },
        { value: "brincos", label: "Brincos" },
        { value: "pulseiras", label: "Pulseiras" },
        { value: "aneis", label: "Anéis" },
        { value: "conjuntos", label: "Conjuntos" },
    ];

    return (
        <div style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '2rem' }}>Nossa Coleção</h1>

            {/* Category Filters */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
                {categories.map((cat) => (
                    <button
                        key={cat.label}
                        onClick={() => setSelectedCategory(cat.value)}
                        style={{
                            padding: '0.5rem 1.5rem',
                            border: selectedCategory === cat.value ? '2px solid var(--foreground)' : '1px solid #ddd',
                            backgroundColor: selectedCategory === cat.value ? 'var(--foreground)' : 'transparent',
                            color: selectedCategory === cat.value ? '#fff' : 'var(--foreground)',
                            cursor: 'pointer',
                            borderRadius: '4px',
                            fontSize: '0.9rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            {/* Products Grid */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
                    Carregando produtos...
                </div>
            ) : products.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
                    Nenhum produto encontrado nesta categoria.
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {products.map((product) => (
                        <Link href={`/shop/${product.id}`} key={product.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div>
                                <div style={{
                                    backgroundColor: '#f5f5f5',
                                    aspectRatio: '1/1',
                                    marginBottom: '1rem'
                                }}>
                                    {/* Product Image */}
                                </div>
                                <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                                <p style={{ color: '#666', fontSize: '0.9rem' }}>
                                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
