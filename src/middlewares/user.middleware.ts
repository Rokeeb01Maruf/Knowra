import type { Request, Response, NextFunction } from "express"
import { parser } from "../../config/multer.js"
import { createProfileSchema, languageSchema, projectSchema, skillSchema, userInfoSchema } from "../../utils/zod.js"

export const createProfileMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body

    const is_valid = createProfileSchema.safeParse(data)
    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : is_valid.error.issues
        })
    }

    next()
}

export const createProfileParser = parser(3)

export const skillMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body

    const is_valid = skillSchema.safeParse(data)
    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : is_valid.error.issues
        })
    }
}

export const languageMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body

    const is_valid = languageSchema.safeParse(data)
    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : is_valid.error.issues
        })
    }
}

export const projectMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body

    const is_valid = projectSchema.safeParse(data)
    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : is_valid.error.issues
        })
    }

    next()
}

export const updateUserInfoMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body

    const is_valid = userInfoSchema.safeParse(data)
    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : is_valid.error.issues
        })
    }

    next()
}