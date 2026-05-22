import type { NextFunction, Request, Response } from "express";
import { pool } from "../config/db.js";
import { responseHandler } from "../utils/responseHandler.js";
import { setandrequestOtp } from "../utils/otp.js";
import { redis } from "../config/redisClient.js";
import { setCookie } from "../utils/setCookie.js";
import bcrypt from 'bcrypt'

const checkEmailExistence = async (email: string): Promise<boolean> => {
    const result = await pool.query(`
        SELECT EXISTS (
            SELECT 1 FROM users WHERE email = $1
        ) as "exists";`,
        [email] 
    );

    return result.rows[0].exists;
}

const checkUsernameExistence = async (username: string): Promise<boolean> => {
    const result = await pool.query(`
        SELECT EXISTS (
            SELECT 1 FROM users WHERE username = $1
        ) as "exists";`,
        [username] 
    );

    return result.rows[0].exists;
}

export const userSignUp = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const {email, username, name, password} = req.body;

        const emailExistence = await checkEmailExistence(email);
        if(emailExistence){
            return responseHandler(res,409, false, 'Email already exist.');
        }

        const usernameExistence = await checkUsernameExistence(username);
        if(usernameExistence){
            return responseHandler(res,409, false, 'Username already exist.');
        }

        const set =  await setandrequestOtp(email);

        if(!set){
            return responseHandler(res, 400, false, 'Otp sent recently. You can request new Otp after 60 seconds.')
        }

        await redis
            .multi()
            .hset(`users:${email}`, {
                username,
                name,
                password,
                function_type:'registration'
            })
            .expire(`users:${email}`, 300)
            .exec();

        return responseHandler(res, 200, true, 'Otp requested successfully.');

    } catch(err){
        next(err);
    }
}

export const userOtpVerification = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const {otp, email} = req.body;
        const redisOtp = await redis.get(`users:${email}:otp`);

        if(!redisOtp) return responseHandler(res, 400, false, 'Invalid or expired otp.');
        
        if(parseInt(redisOtp, 10) != parseInt(otp,10)) return responseHandler(res, 400, false, 'Invalid or expired otp');

        const data = await redis.hgetall(`users:${email}`);

        if(Object.keys(data).length === 0) return responseHandler(res, 404, false, 'Session ended. Please try again');

        const query = `INSERT INTO users (username, email, name, password)
        VALUES ($1, $2, $3, $4)
        RETURNING id;`;

        //password hashing
        const hashedPassword = await bcrypt.hash(data.password as string, 7);

        const values = [data.username, email, data.name, hashedPassword];

        const result = await pool.query(query, values);

        await redis.del(`users:${email}`);

        setCookie(res, result.rows[0]);

        return responseHandler(res, 200, true, 'Otp verified and Cookie has been set.', {email, username: data.username, name: data.name});

    } catch(err){
        next(err);
    }
}

export const userLogIn = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const {email, password} = req.body;

        const query = `SELECT * FROM users WHERE email = $1;`;

        const values = [email];

        const result = await pool.query(query, values);

        if(result.rowCount === 0) return responseHandler(res, 204, false, 'Invalid email.');

        const pass = await bcrypt.compare(password.trim(), result.rows[0].password);

        if(!pass) return responseHandler(res, 401, false, 'Invalid password.');
        else{
            const userId = result.rows[0].id;

            const query2 = `SELECT id FROM sellers WHERE user_id = $1;`;

            const values2 = [userId];

            const result2 = await pool.query(query2, values2)

            if (result2.rows.length === 0) {
                setCookie(res, {id:userId}, 'users');
            } else {
                const sellerId = result2.rows[0].id;
                setCookie(res, {id:userId, sellerId}, 'sellers')
            }
            const data = {email, username: result.rows[0].username, name: result.rows[0].name}
            return responseHandler(res, 200, true, 'Successfully login', data);
        }

    } catch(err) {
        next(err);
    }
}