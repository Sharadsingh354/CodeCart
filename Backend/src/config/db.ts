import dotenv from 'dotenv';
import { Pool } from 'pg';
import { createClient } from '@supabase/supabase-js'
dotenv.config();

export const pool = new Pool({
    connectionString: process.env.DB_URL
});

export const supabase = createClient(process.env.SUPABASE_URL as string, process.env.SUPABASE_PUBLISHABLE_KEY as string)