import type { Request, Response, NextFunction } from "express"
import { parser } from "../../config/multer.js"
import { createProfileSchema } from "../../utils/zod.js"

export const createProfileMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body

    const is_valid = createProfileSchema.safeParse(data)
    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : is_valid.error.flatten
        })
    }

    next()
}

export const createProfileParser = parser(3)