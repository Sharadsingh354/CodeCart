import './workers/otpWorker.js'
import express  from "express";
const app = express();

import dotenv from 'dotenv';
dotenv.config();

const requiredEnv = [
    'DB_URL',
    'SUPABASE_URL',
    'SUPABASE_PUBLISHABLE_KEY',
    'PORT',
    'NODEMAILER_EMAIL',
    'NODEMAILER_EMAIL_PSWD',
    'REDIS_URL',
    'CLOUDINARY_API_SECRET',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_CLOUD_NAME'
] as const;

requiredEnv.forEach((key) => {
    if(!process.env[key]){
        console.error(`Missing env: ${key}`);
        throw new Error(`Missing env: ${key}`);
    }
});


import { createCartsTable, createReviewsTable, createUsersTable, createWishlistsTable } from "./models/userModels.js";
import { createProjectsTable } from "./models/projectModels.js";
import { createPaymentsTable } from "./models/paymentModels.js";
import { createPurchasesTable,createPurchasedItemsTable } from "./models/purchseModels.js";
import { createSellerTable } from './models/sellerModels.js';
await createUsersTable();
await createSellerTable();
await createProjectsTable();
await createReviewsTable();
await createWishlistsTable();
await createCartsTable();
await createPaymentsTable();
await createPurchasesTable();
await createPurchasedItemsTable();


app.use(express.json());

import authRoutes from './routes/authRoutes.js';
app.use('/auth', authRoutes);

import { errorHandler } from "./middlewares/errorHandler.js";
app.use(errorHandler);

app.listen(process.env.PORT || 5000);