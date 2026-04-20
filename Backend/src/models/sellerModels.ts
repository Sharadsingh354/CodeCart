import { pool } from "../config/db.js"

export const createSellerTable = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS sellers(
                id SERIAL PRIMARY KEY,
                user_id INT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
                razorpay_account_id TEXT NOT NULL,
                bio TEXT,
                is_verified BOOLEAN NOT NULL DEFAULT FALSE,
                accepted_terms BOOLEAN NOT NULL DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT NOW()
            ); 
        `);
    } catch (err) {
        console.error('Error in creating users table', err)
    }
}
