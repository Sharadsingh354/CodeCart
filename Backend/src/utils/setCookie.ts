import type { Response } from "express";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();


export const setCookie = (res:Response, id: {id: number}, type: 'admin'|'users' = 'users') => {
    const payload = {
        id: id.id,
        type
    }

    const  token = jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn: '7d'});

    const options = {
        expires: new Date(Date.now() + 7 *24 *60 *60 *1000),
        httpOnly:true,
        sameSite: 'none' as const,
        secure: true
    }

    res.cookie('CodeCart_cookie', token, options);    
}