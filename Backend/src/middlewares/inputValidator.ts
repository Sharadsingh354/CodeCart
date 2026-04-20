import { success, z } from "zod";
import type { Response, Request, NextFunction } from "express";

export const inputValidator = <T extends z.ZodTypeAny>(schema: T) => {
    return (req: Request, res: Response, next: NextFunction ) => {
        const result =  schema.safeParse(req.body);
        if(!result.success){
            return res.status(422).json({
                success: false,
                message: 'Bad input',
                error: result.error
            });
        }
        req.body = result.data;
        next();
    }
}
