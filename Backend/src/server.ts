import express  from "express"
const app = express();

import dotenv from 'dotenv';
dotenv.config();

const requiredEnv = [
    'DB_URL'
]

requiredEnv.forEach((key) => {
    if(!process.env[key]){
        console.error(`Missing env: ${key}`);
        throw new Error(`Missing env: ${key}`);
    }
});
