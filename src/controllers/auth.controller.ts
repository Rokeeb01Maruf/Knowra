import type { Request, Response } from "express"
import crypto from "crypto"
import {
    signUpServive,
    generateTokenService,
    getUserByEmailService,
    storeOtpService,
    generateOtp,
    storePasswordTokenService
} from "../services/auth.service.js"
import { sendVerificationEmail, sendPasswordEmail } from "../../utils/email.js"
import {
    storeRefreshToken,
    getUserById,
    getRefreshToken,
    retrieveOtp,
    updateUser,
    deleteOtp,
    otpTimeLeft,
    getUserByEmailRepo,
    getToken,
    useToken,
    getUserByIdWithPassword
} from "../repositories/auth.repo.js"
import { hashPassword, verifyPassword } from "../../utils/argon.js"
import { Prisma } from "../../generated/prisma/client.js"

export const signUpController = async (req: Request, res: Response) => {
    const data = req.body
    try {
        const user = await signUpServive(data)

        const otp = generateOtp()
        await storeOtpService(user.id, otp, "email")

        try {
            await sendVerificationEmail(user.email, otp, user.first_name)
        } catch (error) {
            console.error("Error sending verification email:", error)
            return res.status(201).json({
                "success": true,
                "message": "email verfication code sent successfully",
                "data": {
                    id: user.id,
                }
            })
        }

        return res.status(201).json(
            {
                "success": true,
                "message": "email verfication code sent successfully",
                "data": {
                    id: user.id,
                }
            }
        )
    } catch (error: any) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code = "P2002") {
                return res.status(409).json({
                    success: false,
                    message: "user already exist",
                    errors: "user already signup with this email"
                })
            }
        } else {
            console.log(error)
            return res.status(500).json({
                success: false,
                message: "internal server error",
                errors: "server failed to register user"
            })
        }
    }
}

export const signInController = async (req: Request, res: Response) => {
    const data = req.body
    try {
        const user = await getUserByEmailService(data.email)
        if (!user) throw new Error("invalid email or password")

        if (!user.is_email_verified) throw new Error("unverified")

        const is_valid = await verifyPassword(user.password, data.password)
        if (!is_valid) throw new Error("invalid email or password")

        const tokens = generateTokenService(user)

        await storeRefreshToken({ userId: user.id, token: tokens.refresh })

        res.cookie("refresh", tokens.refresh, {
            httpOnly : true,
            sameSite : "none",
            secure : true,
            maxAge : 2 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "user sign in successfully",
            data: {
                id: user.id,
                tokens : {
                    access : tokens.access
                }
            }
        })
    } catch (error: any) {
        if (error.message == "invalid email or password") {
            return res.status(400).json({
                success: false,
                message: "bad request",
                errors: "invalid email or password"
            })
        } else if (error.message === "unverified") {
            return res.status(403).json({
                success: false,
                message: "forbidden",
                errors: "pls verify your email first before signing in"
            })
        } else if (error.message === "inactive user") {
            return res.status(403).json({
                success: false,
                message: "forbidden",
                errors: "you cannot perform this action"
            })
        } else {
            console.log(error)
            return res.status(500).json({
                success: false,
                message: "internal server error",
                errors: "server failed to sign user in"
            })
        }
    }
}

export const refreshTokenController = async (req: Request, res: Response) => {
    const payload = (req as any).user
    const { refresh } = req.body
    try {
        const token = await getRefreshToken(payload.userId)
        if (!token) throw new Error("invalid token")
        if (String(refresh) != String(token?.token)) throw new Error("invalid token")

        const user = await getUserById(payload.userId)
        if (!user) throw new Error("invalid token")

        const tokens = generateTokenService({ id: user.id, is_active: user.is_active })
        await storeRefreshToken({ userId: user.id, token: tokens.refresh })

        res.cookie("refresh", tokens.refresh, {
            httpOnly: true,
            sameSite: "none",
            secure: true,
            maxAge: 2 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "token refreshed successfully",
            data: {
                id: user.id,
                tokens : {
                    access : tokens.access
                }
            }
        })
    } catch (error: any) {
        if (error.message === "invalid token") {
            return res.status(400).json({
                success: false,
                message: "bad request",
                errors: "invalid or expired token"
            })
        } else {
            console.log(error)
            return res.status(500).json({
                success: false,
                message: "internal server error",
                errors: "server failed to refresh user token"
            })
        }
    }
}

export const verifyEmailController = async (req: Request, res: Response) => {
    const { email, otp } = req.body
    try {
        const user = await getUserByEmailRepo(email)
        if(!user) throw new Error("invalid or expired")
        const hashedOtp = await retrieveOtp(user.id, "email")
        if (!hashedOtp) throw new Error("invalid or expired otp")

        const is_valid = await verifyPassword(hashedOtp, otp)
        if (!is_valid) throw new Error("invalid or expired otp")

        const updatedUser = await updateUser(user.id, { is_email_verified: true })
        const tokens = generateTokenService({ id: updatedUser.id, is_active: updatedUser.is_active })

        await deleteOtp(user.id, "email")
        await storeRefreshToken({ userId: updatedUser.id, token: tokens.refresh })

        res.cookie("refresh", tokens.refresh, {
            httpOnly: true,
            sameSite: "none",
            secure: true,
            maxAge: 2 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "email verified successfully",
            data: {
                id: updatedUser.id,
                tokens : {
                    access : tokens.access
                }
            }
        })
    } catch (error: any) {
        if (error.message === "invalid or expired otp") {
            return res.status(400).json({
                success: false,
                message: "bad request",
                errors: "invalid or expired otp"
            })
        }

        return res.status(500).json({
            success: false,
            message: "internal server error",
            errors: "server failed to verify user"
        })
    }
}

export const resendEmailController = async (req: Request, res: Response) => {
    const { email } = req.body

    try {
        const user = await getUserByEmailRepo(email)
        if (!user) throw new Error("invalid user")

        if (user.is_email_verified) throw new Error("already verified")
        if (!user.is_active) throw new Error("forbidden")

        const timeLeft = await otpTimeLeft(user.id, "email")
        if (timeLeft > 240) throw new Error("can't send otp")

        const otp = generateOtp()
        const storeOtp = await storeOtpService(user.id, otp, "email")

        await sendVerificationEmail(user.email, otp, user.first_name)

        return res.status(200).json({
            success: true,
            message: "otp resent successfully if user with this email exists",
            data: {
                id : user.id
            }
        })
    } catch (error: any) {
        if (error.message === "already verified") {
            return res.status(400).json({
                success: false,
                message: "bad request",
                errors: "email already verified"
            })
        } else if (error.message === "invalid user") {
            return res.status(200).json({
                success: true,
                message: "otp resent successfully if user with this email exists",
                data: {}
            })
        } else if (error.message === "forbidden") {
            return res.status(403).json({
                success: false,
                message: "forbidden",
                errors: "you cannot perform this action"
            })
        } else if (error.message === "can't send otp") {
            return res.status(429).json({
                success: false,
                message: "too many requests",
                errors: "please wait for a while before requesting another otp"
            })
        } else {
            console.log(error)
            return res.status(500).json({
                success: false,
                message: "internal server error",
                errors: "server failed to resend otp"
            })
        }
    }
}

export const passwordRequestController = async (req: Request, res: Response) => {
    const { email } = req.body

    try {
        const user = await getUserByEmailRepo(email)
        if (!user) throw new Error("invalid user")
        if (!user.is_email_verified) throw new Error("unverified")
        if (!user.is_active) throw new Error("inactive user")

        const timeLeft = await otpTimeLeft(user.id, "password")
        if (timeLeft > 240) throw new Error("can't send otp")

        const otp = generateOtp()
        await storeOtpService(user.id, otp, "password")
        await sendPasswordEmail(user.email, otp, user.first_name)

        return res.status(200).json({
            success: true,
            message: "password reset otp has been sent to email if user with this email exists",
            data: {}
        })
    } catch (error: any) {
        if (error.message === "invalid user") {
            return res.status(200).json({
                success: true,
                message: "password reset otp has been sent to email if user with this email exists",
                data: {}
            })
        } else if (error.message === "unverified") {
            return res.status(400).json({
                success: false,
                message: "bad request",
                errors: "please verify your email first"
            })
        } else if (error.message === "inactive user") {
            return res.status(403).json({
                success: false,
                message: "forbidden",
                errors: "you cannot perform this action"
            })
        } else if (error.message === "can't send otp") {
            return res.status(429).json({
                success: false,
                message: "too many requests",
                errors: "please wait for a while before requesting another otp"
            })
        } else {
            return res.status(500).json({
                success: false,
                message: "internal server error",
                errors: "server failed to send password reset otp"
            })
        }
    }
}

export const verifyPasswordOtpController = async (req: Request, res: Response) => {
    const { otp, email } = req.body

    try {
        const user = await getUserByEmailService(email)
        if (!user) throw new Error("invalid")

        const hashedOtp = await retrieveOtp(user.id, "password")
        if (!hashedOtp) throw new Error("invalid")

        const is_valid = await verifyPassword(hashedOtp, otp)
        if (!is_valid) throw new Error("invalid")

        const code = crypto.randomBytes(32).toString("base64url")
        const token = await storePasswordTokenService(user.id, code)

        return res.status(200).json({
            success: true,
            message: "otp verified successfully",
            data: {
                id: token.user_id,
                token: token.token
            }
        })
    } catch (error: any) {
        if (error.message === "invalid") {
            return res.status(400).json({
                success: false,
                message: "bad request",
                errors: "invalid or expired token"
            })
        } else {
            console.log(error)
            return res.status(500).json({
                success: false,
                message: "internal server error",
                errors: "server failed to verify token"
            })
        }
    }
}

export const passwordResetController = async (req: Request, res: Response) => {
    const { token, password } = req.body

    try {
        const userToken = await getToken(token)
        if (!userToken) throw new Error("invalid")

        if (new Date(Date.now()) > userToken.expires_at) throw new Error("invalid")
        if (userToken.is_used) throw new Error("invalid")

        const hashedPassword = await hashPassword(password)
        await useToken(userToken.id, hashedPassword)

        return res.status(200).json({
            success: true,
            message: "password reset successfully",
            data: {}
        })
    } catch (error: any) {
        console.log(error)
        if (error.message === "invalid") {
            return res.status(400).json({
                success: false,
                message: "bad request",
                errors: "invalid or expired token"
            })
        } else {
            return res.status(500).json({
                success: false,
                message: "internal server error",
                error: "server failed to reset password"
            })
        }
    }
}

export const changePasswordController = async (req: Request, res: Response) => {
    const payload = (req as any).user
    const { old_password, new_password } = req.body
    try {
        const user = await getUserByIdWithPassword(payload.userId)
        if (!user || !user.is_active) throw new Error("not found")

        const is_valid = await verifyPassword(user.password, old_password)
        if (!is_valid) throw new Error("incorrect password")

        const hashedPassword = await hashPassword(new_password)
        const updatePassword = await updateUser(user.id, { password: hashedPassword })

        return res.status(200).json({
            success: true,
            message: "password updated successfully",
            data: {}
        })
    } catch (error: any) {
        if (error.message === "not found") {
            return res.status(403).json({
                success: false,
                message: "forbidden",
                errors: "you cannot perform this action"
            })
        } else if (error.message === "incorrect password") {
            return res.status(400).json({
                success: false,
                message: "bad request",
                errors: "pls provide a correct password"
            })
        } else {
            return res.status(500).json({
                success: false,
                message: "internal server error",
                errors: "server failed to change password"
            })
        }
    }
}

export const signOutController = async (req: Request, res: Response) => {
    const payload = (req as any).user
    try{
        const user = await getUserById(payload.userId)
        if (!user) throw new Error("invalid token")
    
        const tokens = generateTokenService({ id: user.id, is_active: user.is_active })
        await storeRefreshToken({ userId: user.id, token: tokens.refresh })

        res.cookie("refresh", "",{
            httpOnly : true,
            path : "/",
            sameSite : "none"
        })

        return res.status(200).json({
            success : true,
            message : "user signed out successfully",
            data : {}
        })
    }catch(error :any){
        console.log(error)
        if(error.message === "invalid token"){
            return res.status(400).json({
                success : false,
                message : "bad request",
                errors : "invalid or expired token"
            })
        }else{
            return res.status(500).json({
                success : false,
                message : "internal server error",
                errors  : "server failed to sign out user"
            })
        }
    }
}