import { Request, Response, NextFunction } from "express"
import { stat } from "node:fs"

interface customerError extends Error {
    statusCode?: number
}

export const globalErrorHandler = (
    err: customerError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const statusCode = err.statusCode || 500
    return res.status(statusCode).json({
        success: false,
        statusCode: statusCode,
        message: err.message || "Internal server Error",
        
    })
}