import { pool } from "../config/db.js";


export const createPurchasesTable = async () => {
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS purchases(
                id SERIAL PRIMARY KEY,
                buyer_id INT NOT NULL REFERENCES users(id),
                payment_id INT NOT NULL REFERENCES payments(id),
                amount_paid INT NOT NULL,
                created_at TIMESTAMP DEFAULT NOW()
            );
        `);
    } catch(err){
        console.error('Error creating purchases table', err);
    }
}

export const createPurchasedItemsTable = async () => {
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS purchased_items(
                id SERIAL PRIMARY KEY,
                project_price INT NOT NULL,
                purchase_id INT NOT NULL REFERENCES purchases(id),
                project_id INT NOT NULL REFERENCES projects(id),
                seller_id INT NOT NULL REFERENCES sellers(id)
            ); 
        `);
    } catch(err){
        console.error('Error creating purchased_items table', err);
    }
}
//In above table amount_paid and project_price is in paisa