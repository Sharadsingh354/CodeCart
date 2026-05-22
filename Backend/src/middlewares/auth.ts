import type { NextFunction, Request, Response } from "express";
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken'
import { responseHandler } from "../utils/responseHandler.js";
dotenv.config();


export const auth = (req:Request, res:Response, next: NextFunction) => {
    try{
        const token  = req.cookies.CodeCart_cookie;

        if(!token || token === undefined){
            return responseHandler(res, 401, false, 'Token not found.');
        }

        try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
            req.body.user = decoded;
            next();

        }catch(err){
            console.error(err);
            return responseHandler(res, 401, false, 'Invalid token.');
        }

    }catch(err){
        next(err);
    }
}

export const requiredType = (type: 'admin' | 'users' | 'sellers' = 'users') => (req: Request, res: Response, next: NextFunction) => {
    try{
        if(req.body.user.type === type){
            next();
        } else {
            return responseHandler(res, 403, false, 'Access denied.');
        }
    } catch(err){
        next(err)
    }
}