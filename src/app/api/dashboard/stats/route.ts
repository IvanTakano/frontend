import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
    try {
        // Run queries in parallel
        const [
            productsCount,
            ordersCount,
            usersCount,
            salesTotal,
            recentOrders,
            salesByCategory
        ] = await Promise.all([
            pool.query('SELECT COUNT(*) FROM products'),
            pool.query('SELECT COUNT(*) FROM orders'),
            pool.query('SELECT COUNT(*) FROM users'),
            pool.query('SELECT COALESCE(SUM(total), 0) as total FROM orders'),
            pool.query('SELECT * FROM orders ORDER BY created_at DESC LIMIT 5'),
            pool.query(`
                SELECT p.category, COALESCE(SUM(oi.subtotal), 0) as total
                FROM order_items oi
                JOIN products p ON oi.product_id = p.id
                GROUP BY p.category
            `)
        ]);

        return NextResponse.json({
            totalSales: parseFloat(salesTotal.rows[0].total),
            totalOrders: parseInt(ordersCount.rows[0].count),
            totalProducts: parseInt(productsCount.rows[0].count),
            totalCustomers: parseInt(usersCount.rows[0].count),
            recentOrders: recentOrders.rows.map(order => ({
                id: order.id,
                customer: order.customer_name,
                date: order.created_at,
                total: parseFloat(order.total),
                status: order.status,
            })),
            salesByCategory: salesByCategory.rows.map(row => ({
                category: row.category,
                amount: parseFloat(row.total),
            })),
        });
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
