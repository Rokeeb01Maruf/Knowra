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


z.object({
    project: z.object({
        title: z.string(),
        descripion: z.string(),
        link: z.url().optional()
    }).optional(),
    languages: z.array(
        z.object({
            name: z.string(),
            level: z.enum(["beginner", "intermediate", "advance"])
        })
    ),
    skills : z.array(
        z.object({
            categoryId : z.uuid(),
            name : z.string().max(50),
            level : z.enum(["beginner", "intermediate", "advance"])
        })
    )
})

export const createProfileSchema = z.object({
    project_title : z.string().max(50).optional(),
    project_description : z.string().optional(),
    project_link : z.url().optional(),
    language_name : z.string(),
    language_level : z.enum(["beginner", "intermediate", "advance"]),
    skill_name : z.string(),
    skill_level : z.enum(["beginner", "intermediate", "advance"])
})