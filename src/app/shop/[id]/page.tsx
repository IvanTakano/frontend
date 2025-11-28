"use client";

import { useProduct } from "@/hooks/useProduct";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/contexts/CartContext";
import Link from "next/link";
import { notFound } from "next/navigation";
import React, { useState } from "react";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = React.use(params);
    const { product, loading, error } = useProduct(resolvedParams.id);
    const { products: relatedProducts } = useProducts({ limit: 4, visible: true });
    const { addToCart, getItemQuantity } = useCart();
    const [quantity, setQuantity] = useState(1);

    if (loading) {
        return (
            <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                <p style={{ color: '#666' }}>Carregando produto...</p>
            </div>
        );
    }

    if (error || !product) {
        notFound();
    }

    const currentCartQuantity = getItemQuantity(product.id);
    const availableStock = product.stockQuantity - currentCartQuantity;

    const handleAddToCart = () => {
        addToCart({
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0] || '/placeholder-product.jpg',
            stockQuantity: product.stockQuantity
        }, quantity);

        alert(`${quantity} ${quantity > 1 ? 'itens adicionados' : 'item adicionado'} ao carrinho!`);
        setQuantity(1);
    };

    return (
        <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '5rem' }}>
                {/* Product Image */}
                <div style={{ backgroundColor: '#f5f5f5', aspectRatio: '1/1' }}>
                    {/* Image placeholder */}
                </div>

                {/* Product Info */}
                <div>
                    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem' }}>
                        {product.name}
                    </h1>
                    <p style={{ fontSize: '1.5rem', color: 'var(--foreground)', marginBottom: '2rem', fontWeight: 500 }}>
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                    </p>
                    <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '2rem' }}>
                        {product.description || 'Produto de alta qualidade da Penina Semijoias.'}
                    </p>
                    <p style={{ marginBottom: '2rem', color: '#666' }}>
                        <strong>Estoque:</strong> {availableStock > 0 ? `${availableStock} unidades disponíveis` : 'Esgotado'}
                        {currentCartQuantity > 0 && <span style={{ marginLeft: '0.5rem', color: '#4caf50' }}>({currentCartQuantity} no carrinho)</span>}
                    </p>

                    {/* Quantity Selector */}
                    {availableStock > 0 && (
                        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <label style={{ fontWeight: 500 }}>Quantidade:</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        border: '1px solid #ddd',
                                        background: '#fff',
                                        cursor: 'pointer',
                                        fontSize: '1rem'
                                    }}
                                >
                                    -
                                </button>
                                <span style={{ minWidth: '40px', textAlign: 'center', fontWeight: 500 }}>{quantity}</span>
                                <button
                                    onClick={() => setQuantity(Math.min(availableStock, quantity + 1))}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        border: '1px solid #ddd',
                                        background: '#fff',
                                        cursor: 'pointer',
                                        fontSize: '1rem'
                                    }}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    )}

                    <button
                        onClick={handleAddToCart}
                        disabled={availableStock === 0}
                        style={{
                            padding: '1rem 3rem',
                            backgroundColor: availableStock > 0 ? 'var(--foreground)' : '#ccc',
                            color: '#fff',
                            border: 'none',
                            cursor: availableStock > 0 ? 'pointer' : 'not-allowed',
                            fontSize: '1rem',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            width: '100%'
                        }}
                    >
                        {availableStock > 0 ? 'Adicionar ao Carrinho' : 'Esgotado'}
                    </button>
                </div>
            </div>

            {/* Related Products */}
            <div>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '2rem' }}>
                    Você também pode gostar
                </h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {relatedProducts.filter(p => p.id !== product.id).slice(0, 4).map((relatedProduct) => (
                        <Link href={`/shop/${relatedProduct.id}`} key={relatedProduct.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div>
                                <div style={{ backgroundColor: '#f5f5f5', aspectRatio: '1/1', marginBottom: '1rem' }}>
                                    {/* Image */}
                                </div>
                                <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{relatedProduct.name}</h3>
                                <p style={{ color: '#666', fontSize: '0.9rem' }}>
                                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(relatedProduct.price)}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
