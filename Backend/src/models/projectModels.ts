import { pool } from "../config/db.js";

export const createProjectsTable = async () => {
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS projects(
                id SERIAL PRIMARY KEY,
                seller_id INT NOT NULL REFERENCES sellers(id) ON DELETE CASCADE,
                title VARCHAR(300) NOT NULL,
                languages VARCHAR(300) NOT NULL,
                description TEXT NOT NULL,
                image_url TEXT[5],
                price INT NOT NULL,
                status VARCHAR(20) NOT NULL DEFAULT 'upload_pending' CHECK (status IN ('upload_pending', 'active'))
                rating NUMERIC(2,1) DEFAULT 0.0 CHECK(rating >= 0 AND rating <= 5.0),
                project_path TEXT,
                created_at TIMESTAMP DEFAULT NOW()
            ); 
        `);
    } catch(err){
        console.error('Error creating projects table', err);
    }
}
//In projects table price is in paisa