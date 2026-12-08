import * as z from "zod"

export const signupSchema = z.object({
    first_name : z.string().max(100),
    last_name : z.string().max(100),
    email : z.email().max(255),
    password : z.string().max(255),
})

export const signinSchema = z.object({
    email : z.email().max(255),
    password : z.string().max(255)
})

export const verifyEmailSchema = z.object({
    id : z.uuid(),
    otp : z.string()
})

export const verifyEmailResendSchema = z.object({
    id : z.uuid()
})

export const passwordRequestSchema = z.object({
    email : z.email()
})

export const passwordResetSchema = z.object({
    token : z.string(),
    password : z.string().min(8)
})