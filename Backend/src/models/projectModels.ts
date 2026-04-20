import { pool } from "../config/db.js";

export const createProjectsTable = async () => {
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS projects(
                id SERIAL PRIMARY KEY,
                user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                tittle VARCHAR(300) NOT NULL,
                languages VARCHAR(300) NOT NULL,
                description TEXT NOT NULL,
                image_url TEXT[5] NOT NULL,
                price INT NOT NULL,
                rating NUMERIC(2,1) DEFAULT 0.0 CHECK(rating >= 0 AND rating <= 5.0),
                storage_url TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT NOW()
            ); 
        `);
    } catch(err){
        console.error('Error creating projects table', err);
    }
}
//In projects table price is in paisa