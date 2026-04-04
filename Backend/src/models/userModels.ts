import { pool } from "../config/db.js";

await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(200) UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
    );
`);

await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews(
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        project_id  INT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        rating NUMERIC(2,1) DEFAULT 0.0 CHECK(rating >= 0 AND rating <= 5.0),
        comment VARCHAR(5000) NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
    );
`);

await pool.query(`
    CREATE TABLE IF NOT EXISTS wishlists(
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        project_id INT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        added_at TIMESTAMP DEFAULT NOW(),
        UNIQUE(user_id, product_id)
    );
`);

await pool.query(`
    CREATE TABLE IF NOT EXISTS carts(
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        project_id INT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        added_at TIMESTAMP DEFAULT NOW(),
        UNIQUE(user_id, product_id)
    );
`);

