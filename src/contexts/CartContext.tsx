"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CartItem {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    stockQuantity: number;
}

interface CartState {
    items: CartItem[];
    total: number;
    itemCount: number;
}

interface CartContextType {
    cart: CartState;
    addToCart: (product: Omit<CartItem, 'quantity'>, quantity?: number) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getItemQuantity: (productId: string) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartState>(() => {
        // Load from localStorage on initialization
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('penina_cart');
            if (saved) {
                try {
                    return JSON.parse(saved);
                } catch {
                    return { items: [], total: 0, itemCount: 0 };
                }
            }
        }
        return { items: [], total: 0, itemCount: 0 };
    });

    // Save to localStorage whenever cart changes
    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('penina_cart', JSON.stringify(cart));
        }
    }, [cart]);

    // Calculate totals
    const calculateTotals = (items: CartItem[]): { total: number; itemCount: number } => {
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
        return { total, itemCount };
    };

    const addToCart = (product: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
        setCart(prevCart => {
            const existingItemIndex = prevCart.items.findIndex(item => item.productId === product.productId);

            let newItems: CartItem[];

            if (existingItemIndex > -1) {
                // Product already in cart, update quantity
                newItems = [...prevCart.items];
                const newQuantity = newItems[existingItemIndex].quantity + quantity;

                // Check stock limit
                if (newQuantity > product.stockQuantity) {
                    alert(`Quantidade máxima disponível: ${product.stockQuantity}`);
                    return prevCart;
                }

                newItems[existingItemIndex] = {
                    ...newItems[existingItemIndex],
                    quantity: newQuantity
                };
            } else {
                // New product, add to cart
                if (quantity > product.stockQuantity) {
                    alert(`Quantidade máxima disponível: ${product.stockQuantity}`);
                    return prevCart;
                }

                newItems = [...prevCart.items, { ...product, quantity }];
            }

            const { total, itemCount } = calculateTotals(newItems);
            return { items: newItems, total, itemCount };
        });
    };

    const removeFromCart = (productId: string) => {
        setCart(prevCart => {
            const newItems = prevCart.items.filter(item => item.productId !== productId);
            const { total, itemCount } = calculateTotals(newItems);
            return { items: newItems, total, itemCount };
        });
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity < 1) {
            removeFromCart(productId);
            return;
        }

        setCart(prevCart => {
            const newItems = prevCart.items.map(item => {
                if (item.productId === productId) {
                    // Check stock limit
                    if (quantity > item.stockQuantity) {
                        alert(`Quantidade máxima disponível: ${item.stockQuantity}`);
                        return item;
                    }
                    return { ...item, quantity };
                }
                return item;
            });

            const { total, itemCount } = calculateTotals(newItems);
            return { items: newItems, total, itemCount };
        });
    };

    const clearCart = () => {
        if (confirm('Deseja realmente limpar o carrinho?')) {
            setCart({ items: [], total: 0, itemCount: 0 });
        }
    };

    const getItemQuantity = (productId: string): number => {
        const item = cart.items.find(item => item.productId === productId);
        return item ? item.quantity : 0;
    };

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getItemQuantity
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
