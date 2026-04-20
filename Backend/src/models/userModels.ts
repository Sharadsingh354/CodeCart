import { pool } from "../config/db.js";

export const createUsersTable = async () => {
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                username VARCHAR(50) UNIQUE NOT NULL,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(200) UNIQUE NOT NULL,
                password TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT NOW()
            );
        `);

    } catch(err){
        console.error('Error in creating users table', err)
    }
} 

export const createReviewsTable = async () => {
    try{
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

    } catch(err){
        console.error('Error in creating reviews table', err)
    }
} 

export const createWishlistsTable = async () => {
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS wishlists(
                id SERIAL PRIMARY KEY,
                user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                project_id INT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
                added_at TIMESTAMP DEFAULT NOW(),
                UNIQUE(user_id, project_id)
            );
        `);

    } catch(err){
        console.error('Error in creating wishlists table', err)
    }
} 

export const createCartsTable = async () => {
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS carts(
                id SERIAL PRIMARY KEY,
                user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                project_id INT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
                added_at TIMESTAMP DEFAULT NOW(),
                UNIQUE(user_id, project_id)
            );
        `);

    } catch(err){
        console.error('Error in creating carts table', err)
    }
} 
