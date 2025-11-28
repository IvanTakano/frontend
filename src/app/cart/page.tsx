"use client";

import Link from "next/link";
import { Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

    if (cart.items.length === 0) {
        return (
            <div style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem' }}>
                    Seu Carrinho
                </h1>
                <p style={{ color: '#666', marginBottom: '2rem' }}>Seu carrinho está vazio.</p>
                <Link href="/shop" style={{
                    display: 'inline-block',
                    padding: '1rem 2rem',
                    backgroundColor: 'var(--foreground)',
                    color: '#fff',
                    textDecoration: 'none',
                    borderRadius: '4px'
                }}>
                    Continuar Comprando
                </Link>
            </div>
        );
    }

    return (
        <div style={{ padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem' }}>Seu Carrinho</h1>
                <button
                    onClick={clearCart}
                    style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: '#ffebee',
                        color: '#c62828',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                    }}
                >
                    Limpar Carrinho
                </button>
            </div>

            <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '2rem', marginBottom: '2rem' }}>
                {cart.items.map((item) => (
                    <div key={item.productId} style={{
                        display: 'grid',
                        gridTemplateColumns: '100px 1fr auto',
                        gap: '1.5rem',
                        padding: '1.5rem 0',
                        borderBottom: '1px solid #f0f0f0'
                    }}>
                        {/* Product Image */}
                        <div style={{ backgroundColor: '#f5f5f5', aspectRatio: '1/1', borderRadius: '4px' }}>
                            {/* Image placeholder */}
                        </div>

                        {/* Product Info */}
                        <div>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.name}</h3>
                            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}
                            </p>

                            {/* Quantity Controls */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <button
                                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                    style={{
                                        padding: '0.25rem 0.75rem',
                                        border: '1px solid #ddd',
                                        background: '#fff',
                                        cursor: 'pointer',
                                        borderRadius: '4px'
                                    }}
                                >
                                    <Minus size={16} />
                                </button>
                                <span style={{ minWidth: '40px', textAlign: 'center', fontWeight: 500 }}>
                                    {item.quantity}
                                </span>
                                <button
                                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                    disabled={item.quantity >= item.stockQuantity}
                                    style={{
                                        padding: '0.25rem 0.75rem',
                                        border: '1px solid #ddd',
                                        background: item.quantity >= item.stockQuantity ? '#f5f5f5' : '#fff',
                                        cursor: item.quantity >= item.stockQuantity ? 'not-allowed' : 'pointer',
                                        borderRadius: '4px'
                                    }}
                                >
                                    <Plus size={16} />
                                </button>
                                <button
                                    onClick={() => removeFromCart(item.productId)}
                                    style={{
                                        marginLeft: '1rem',
                                        padding: '0.25rem 0.75rem',
                                        border: 'none',
                                        background: 'none',
                                        color: '#c62828',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Subtotal */}
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Summary */}
            <div style={{ backgroundColor: '#f9f9f9', borderRadius: '8px', padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.9rem', color: '#666' }}>Subtotal ({cart.itemCount} {cart.itemCount > 1 ? 'itens' : 'item'})</span>
                    <span style={{ fontWeight: 500 }}>
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cart.total)}
                    </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #ddd' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>Total</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--foreground)' }}>
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cart.total)}
                    </span>
                </div>
                <Link href="/checkout" style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '1rem',
                    backgroundColor: 'var(--foreground)',
                    color: '#fff',
                    textDecoration: 'none',
                    borderRadius: '4px',
                    fontSize: '1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                }}>
                    Finalizar Compra
                </Link>
                <Link href="/shop" style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '1rem',
                    marginTop: '1rem',
                    color: 'var(--foreground)',
                    textDecoration: 'underline',
                    fontSize: '0.9rem'
                }}>
                    Continuar Comprando
                </Link>
            </div>
        </div>
    );
}
