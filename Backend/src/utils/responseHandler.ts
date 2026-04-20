import type { Response } from "express";

export const responseHandler = (res: Response, status: number, succes: boolean, message: string, data: any = null) => {
    return res.status(status).json({
        succes,
        message,
        data
    })    
}