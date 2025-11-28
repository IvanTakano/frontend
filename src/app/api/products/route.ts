import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category');
    const visible = searchParams.get('visible');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    try {
        let query = 'SELECT * FROM products WHERE 1=1';
        const values: any[] = [];
        let paramCount = 1;

        if (category) {
            query += ` AND category = $${paramCount}`;
            values.push(category);
            paramCount++;
        }

        if (visible) {
            query += ` AND is_visible = $${paramCount}`;
            values.push(visible === 'true');
            paramCount++;
        }

        // Get total count for pagination
        const countQuery = query.replace('SELECT *', 'SELECT COUNT(*)');
        const { rows: countRows } = await pool.query(countQuery, values);
        const total = parseInt(countRows[0].count);

        // Add pagination
        query += ` ORDER BY created_at DESC LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
        values.push(limit, offset);

        const { rows: products } = await pool.query(query, values);

        // Map database fields to API response format (snake_case to camelCase)
        const formattedProducts = products.map(p => ({
            ...p,
            stockQuantity: p.stock_quantity,
            isVisible: p.is_visible,
            stock_quantity: undefined,
            is_visible: undefined
        }));

        return NextResponse.json({
            products: formattedProducts,
            pagination: {
                total,
                limit,
                offset,
                hasMore: offset + products.length < total
            }
        });
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Basic validation
        if (!body.name || !body.price || !body.category) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const { rows } = await pool.query(
            `INSERT INTO products (id, name, description, price, category, images, stock_quantity, is_visible)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
            [
                crypto.randomUUID(), // Generate UUID for new products
                body.name,
                body.description || '',
                body.price,
                body.category,
                body.images || [],
                body.stockQuantity || 0,
                body.isVisible !== undefined ? body.isVisible : true
            ]
        );

        const newProduct = rows[0];

        return NextResponse.json({
            ...newProduct,
            stockQuantity: newProduct.stock_quantity,
            isVisible: newProduct.is_visible,
            stock_quantity: undefined,
            is_visible: undefined
        }, { status: 201 });
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
