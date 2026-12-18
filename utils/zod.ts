import * as z from "zod"

export const signupSchema = z.object({
    first_name: z.string().max(100),
    last_name: z.string().max(100),
    email: z.email().max(255),
    password: z.string().max(255),
})

export const signinSchema = z.object({
    email: z.email().max(255),
    password: z.string().max(255)
})

export const verifyEmailSchema = z.object({
    email: z.email(),
    otp: z.string()
})

export const verifyEmailResendSchema = z.object({
    email: z.email()
})

export const passwordResetSchema = z.object({
    token: z.string(),
    password: z.string().min(8)
})

export const passwordChangeSchema = z.object({
    old_password: z.string(),
    new_password: z.string().min(8)
})

export const createProfileSchema = z.object({
    bio : z.string(),
    project_title : z.string().max(50).optional(),
    project_description : z.string().optional(),
    project_link : z.url().optional(),
    language_name : z.string(),
    language_level : z.enum(["beginner", "intermediate", "advance"]),
    skill_category : z.uuid(),
    skill_name : z.string(),
    skill_level : z.enum(["beginner", "intermediate", "advance"])
})

export const skillSchema = z.object({
    name : z.string(),
    categoryId : z.uuid(),
    level : z.enum(["beginner", "intermediate", "advance"])
})

export const languageSchema = z.object({
    name : z.string(),
    level : z.enum(["beginner", "intermediate", "advance"])
})

export const projectSchema = z.object({
    title : z.string(),
    description : z.string().optional(),
    link : z.string().optional()
}).strict()

export const paginationSchema = z.object({
    page : z.coerce.number().int().min(1).default(1),
    limit : z.coerce.number().int().min(1).max(100).default(10)
}).strict()

export const userInfoSchema = z.object({
    first_name : z.string().optional(),
    last_name : z.string().optional()
}).strict()