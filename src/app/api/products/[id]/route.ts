import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const resolvedParams = await params;
    const id = resolvedParams.id;

    try {
        const { rows } = await pool.query('SELECT * FROM products WHERE id = $1', [id]);

        if (rows.length === 0) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        const product = rows[0];
        return NextResponse.json({
            ...product,
            stockQuantity: product.stock_quantity,
            isVisible: product.is_visible,
            stock_quantity: undefined,
            is_visible: undefined
        });
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const resolvedParams = await params;
    const id = resolvedParams.id;

    try {
        const body = await request.json();

        // Build dynamic update query
        const fields: string[] = [];
        const values: any[] = [];
        let paramCount = 1;

        if (body.name) { fields.push(`name = $${paramCount++}`); values.push(body.name); }
        if (body.description !== undefined) { fields.push(`description = $${paramCount++}`); values.push(body.description); }
        if (body.price) { fields.push(`price = $${paramCount++}`); values.push(body.price); }
        if (body.category) { fields.push(`category = $${paramCount++}`); values.push(body.category); }
        if (body.images) { fields.push(`images = $${paramCount++}`); values.push(body.images); }
        if (body.stockQuantity !== undefined) { fields.push(`stock_quantity = $${paramCount++}`); values.push(body.stockQuantity); }
        if (body.isVisible !== undefined) { fields.push(`is_visible = $${paramCount++}`); values.push(body.isVisible); }

        if (fields.length === 0) {
            return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
        }

        values.push(id);
        const query = `UPDATE products SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;

        const { rows } = await pool.query(query, values);

        if (rows.length === 0) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        const updatedProduct = rows[0];
        return NextResponse.json({
            ...updatedProduct,
            stockQuantity: updatedProduct.stock_quantity,
            isVisible: updatedProduct.is_visible,
            stock_quantity: undefined,
            is_visible: undefined
        });
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const resolvedParams = await params;
    const id = resolvedParams.id;

    try {
        const { rowCount } = await pool.query('DELETE FROM products WHERE id = $1', [id]);

        if (rowCount === 0) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
