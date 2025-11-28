"use client";

import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

export default function Header() {
    const { cart } = useCart();

    return (
        <header style={{
            backgroundColor: '#73645F',
            color: '#ffffff',
            padding: '1rem 2rem',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Logo */}
                <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <h1 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.5rem',
                        margin: 0
                    }}>
                        Penina
                    </h1>
                </Link>

                {/* Navigation */}
                <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link href="/shop" style={{ textDecoration: 'none', color: 'inherit', fontSize: '0.95rem' }}>
                        Produtos
                    </Link>
                    <Link href="/about" style={{ textDecoration: 'none', color: 'inherit', fontSize: '0.95rem' }}>
                        Sobre
                    </Link>
                    <button style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>
                        <Search size={20} />
                    </button>
                    <Link href="/cart" style={{ position: 'relative', color: 'inherit' }}>
                        <ShoppingCart size={20} />
                        {cart.itemCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                backgroundColor: '#ffffff',
                                color: '#73645F',
                                borderRadius: '50%',
                                width: '18px',
                                height: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.7rem',
                                fontWeight: 'bold'
                            }}>
                                {cart.itemCount}
                            </span>
                        )}
                    </Link>
                </nav>
            </div>
        </header>
    );
}
