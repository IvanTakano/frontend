import * as dotenv from 'dotenv';
import path from 'path';
import { Client } from 'pg';

// Load environment variables
const envPath = path.resolve(process.cwd(), '.env.local');
console.log('Loading env from:', envPath);
const result = dotenv.config({ path: envPath });

if (result.error) {
    console.error('Error loading .env.local:', result.error);
}

// Helper to create database if not exists
async function createDatabase() {
    const dbName = 'penina_ecommerce';
    // Connect to default postgres database
    const connectionString = process.env.DATABASE_URL?.replace(`/${dbName}`, '/postgres');

    if (!connectionString) {
        console.error('DATABASE_URL is not defined');
        return;
    }

    const client = new Client({ connectionString });

    try {
        await client.connect();
        const { rows } = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${dbName}'`);

        if (rows.length === 0) {
            console.log(`Creating database ${dbName}...`);
            await client.query(`CREATE DATABASE ${dbName}`);
            console.log(`Database ${dbName} created successfully.`);
        } else {
            console.log(`Database ${dbName} already exists.`);
        }
    } catch (err) {
        console.error('Error checking/creating database:', err);
    } finally {
        await client.end();
    }
}

import pool from '../src/lib/db';
import { products as mockProducts } from '../src/lib/data';

async function setupDatabase() {
    await createDatabase();

    const client = await pool.connect();

    try {
        console.log('🔄 Starting database setup...');

        // Drop existing tables to ensure schema update
        console.log('🗑️  Dropping existing tables...');
        await client.query('DROP TABLE IF EXISTS order_items, orders, products, users CASCADE');

        // Create database schema
        console.log('📋 Creating tables...');
        await client.query(`
      -- Products table
      CREATE TABLE IF NOT EXISTS products (
          id VARCHAR(255) PRIMARY KEY,
          name VARCHAR(120) NOT NULL,
          description TEXT,
          price DECIMAL(10, 2) NOT NULL CHECK (price >= 0.01),
          category VARCHAR(50) NOT NULL CHECK (category IN ('colares', 'brincos', 'pulseiras', 'aneis', 'conjuntos')),
          images TEXT[] NOT NULL,
          stock_quantity INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
          is_visible BOOLEAN NOT NULL DEFAULT true,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Users table
      CREATE TABLE IF NOT EXISTS users (
          id VARCHAR(255) PRIMARY KEY DEFAULT gen_random_uuid(),
          email VARCHAR(255) UNIQUE NOT NULL,
          password_hash VARCHAR(255) NOT NULL,
          name VARCHAR(255),
          role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Indexes
      CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
      CREATE INDEX IF NOT EXISTS idx_products_visible ON products(is_visible);
    `);

        console.log('✅ Tables created successfully');

        // Check if products already exist
        const { rows: existingProducts } = await client.query('SELECT COUNT(*) FROM products');

        if (parseInt(existingProducts[0].count) === 0) {
            console.log('📦 Inserting mock products...');

            for (const product of mockProducts) {
                await client.query(
                    `INSERT INTO products (id, name, description, price, category, images, stock_quantity, is_visible)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
                    [
                        product.id,
                        product.name,
                        product.description,
                        product.price,
                        product.category,
                        product.images,
                        product.stockQuantity,
                        product.isVisible
                    ]
                );
            }

            console.log(`✅ Inserted ${mockProducts.length} products`);
        } else {
            console.log(`ℹ️  Database already has ${existingProducts[0].count} products`);
        }

        // Create default admin user (password: admin123)
        const { rows: existingUsers } = await client.query('SELECT COUNT(*) FROM users WHERE email = $1', ['admin@penina.com']);

        if (existingUsers[0].count === '0') {
            console.log('👤 Creating default admin user...');
            // Note: In production, use bcrypt to hash passwords
            await client.query(
                `INSERT INTO users (email, password_hash, name, role)
         VALUES ($1, $2, $3, $4)`,
                ['admin@penina.com', 'admin123', 'Admin', 'admin']
            );
            console.log('✅ Admin user created (email: admin@penina.com, password: admin123)');
        }

        console.log('🎉 Database setup completed successfully!');

    } catch (error) {
        console.error('❌ Error setting up database:', error);
        throw error;
    } finally {
        client.release();
        await pool.end();
    }
}

setupDatabase()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
