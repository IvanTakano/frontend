import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Basic validation
        if (!email || !password) {
            return NextResponse.json(
                { error: 'Email and password are required' },
                { status: 400 }
            );
        }

        const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

        if (rows.length === 0) {
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            );
        }

        const user = rows[0];

        // Verify password (simple comparison for now, should use bcrypt in production)
        // Note: The setup script inserted 'admin123' as plain text or hash?
        // In setup.ts: `VALUES ($1, $2, $3, $4)`, ['admin@penina.com', 'admin123', 'Admin', 'admin']
        // So it's plain text 'admin123' in the password_hash column for this demo.
        if (password !== user.password_hash) {
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            );
        }

        // Generate mock token (in production use JWT)
        const token = Buffer.from(`${user.id}:${user.email}`).toString('base64');

        return NextResponse.json({
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
