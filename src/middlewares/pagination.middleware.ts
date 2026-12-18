import type { Response, Request ,NextFunction } from "express";
import { paginationSchema } from "../../utils/zod.js";

export const paginationMiddleware = async (req :Request, res :Response, next :NextFunction) => {
    const paginations = req.params
    const is_valid = paginationSchema.safeParse(paginations)
    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : "please provide a valid endpoint"
        })
    }

    res.locals.paginations = is_valid.data
    next()
}