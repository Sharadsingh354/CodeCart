import { pool } from "../config/db.js";

await pool.query(`
    CREATE TABLE IF NOT EXISTS payments(
        id SERIAL PRIMARY KEY;
        amount INT NOT NULL,
        provider TEXT NOT NULL DEFAULT razorpay,
        payment_id TEXT NOT NULL,
        status VARCHAR(10) NOT NULL CHECK(status IN ('pending', 'success', failed)),
        created_at TIMESTAMP DEFAULT NOW()
    );
`);

// In payments table amount is in paisa