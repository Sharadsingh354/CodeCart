import { pool } from "../config/db.js";

await pool.query(`
    CREATE TABLE IF NOT EXISTS purchases(
        id SERIAL PRIMARY KEY;
        buyer_id INT NOT NULL REFERENCES users(id),
        payment_id INT NOT NULL REFERENCES payments(id),
        amount_paid INT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
    );
`);

await pool.query(`
    CREATE TABLE IF NOT EXISTS purchased_items(
        id SERIAL PRIMARY KEY,
        project_price INT NOT NULL
        purchase_id INT NOT NULL REFERENCES purchases(id),
        project_id INT NOT NULL REFERENCES projects(id),
        seller_id INT NOT NULL REFERENCES users(id)
    ); 
`);


//In above table amount_paid and project_price is in paisa