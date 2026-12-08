import { hashPassword} from "../../utils/argon.js"
import type{ userType, generateUserTokentype } from "../../utils/types.js"
import { storeUserData, getUserByEmail, storePasswordToken } from "../repositories/auth.repo.js"
import { generateToken } from "../../utils/jwt.js"
import { storeOtp } from "../repositories/auth.repo.js"
import crypto from "crypto"

export const signUpServive = async (user :userType) => {
    const hashedPassword = await hashPassword(user.password)
    user.password = hashedPassword
    return storeUserData(user)
}

export const generateTokenService = (user :generateUserTokentype) => {
    return generateToken(user).tokens
}

export const getUserByEmailService = (email :string) => {
    return getUserByEmail(email)   
}

export const storeOtpService = async (userId :string, code :string, type :string)=>{
    const hashOtp = await hashPassword(code)
    const otp = await storeOtp(userId, hashOtp, type)
    return otp
}

export const generateOtp =()=> {
    return crypto.randomInt(100000, 1000000).toString()
}

export const storePasswordTokenService = async (userId: string, token :string) => {
    const expiresAt = new Date(Date.now() + 5 + 60*1000)
    return await storePasswordToken(userId, token, expiresAt)
}