import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
    console.log(err);
    return res.status(err.status || 500).json({
        success: false,
        message: "Something went wrong.",
        error: err.message
    })
} 