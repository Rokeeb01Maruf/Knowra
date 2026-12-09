import type{ Request, Response, NextFunction } from "express"
import { 
    signupSchema, 
    signinSchema, 
    verifyEmailSchema, 
    verifyEmailResendSchema,
    passwordResetSchema,
    passwordChangeSchema
} from "../../utils/zod.js"
import { verifyRefreshToken, verifyAccessToken } from "../../utils/jwt.js"

export const signUpMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body
    const is_valid = signupSchema.safeParse(data)
    if (!is_valid.success) return res.status(400).json(
        {
            success : false,
            message : "bad request",
            errors : is_valid.error.issues
        }
    )

    next()
}

export const signInMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body
    const is_valid = signinSchema.safeParse(data)
    if (!is_valid.success) return res.status(400).json(
        {
            success : false,
            message : "bad request",
            errors : is_valid.error.message
        }
    )

    next()
}

export const refreshTokenMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const { refresh } = req.body
    if(!refresh || !String(refresh)) return res.status(400).json({
        success : false,
        message : "bad request",
        errors : "please provide a valid token"
    })

    try{
        const payload = verifyRefreshToken(refresh);
        (req as any).user = payload

        next()
    }catch(error){
        return res.status(401).json({
            success : false,
            message : "unauthorized",
            error : "invalid or expired token"
        })
    }
}

export const verifyEmailOtpMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body
    const is_valid = verifyEmailSchema.safeParse(data)

    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : is_valid.error.message
        })
    }

    next()
}

export const verifyEmailResendMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body
    const is_valid = verifyEmailResendSchema.safeParse(data)

    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : is_valid.error.message
        })
    }

    next()
}

export const verifyPasswordReset = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body

    const is_valid = passwordResetSchema.safeParse(data)
    if(!is_valid.success){
        return res.status(400).json({
            success : false,
            message : "bad request",
            errors : is_valid.error.issues
        })
    }

    next()
}

export const verifyPasswordChange = async(req :Request, res :Response, next :NextFunction) => {
    const data = req.body

    const is_valid = passwordChangeSchema.safeParse(data)
    if(!is_valid.success) return res.status(400).json({
        success : false,
        message : "bad requests",
        errors : is_valid.error.issues
    })

    next()

}

export const authorizeUserMiddleware = async(req :Request, res :Response, next :NextFunction) => {
    try{
        const token = req.get("authorization")?.split(" ")[1]
        if(!token) throw new Error("invalid")
        const payload = verifyAccessToken(token);
        (req as any).user = payload

        next()
    }catch(error){
        console.log(error)
        return res.status(401).json({
            success : false,
            message : "unauthorized",
            errors : "pls provide a valid token"
        })
    }
}