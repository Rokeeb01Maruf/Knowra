import "dotenv/config"
import jwt from "jsonwebtoken"

export const generateToken = (user :{id : string, is_active : boolean}) => {
    if (!user.is_active) throw new Error("inactive user")
    const accessToken = jwt.sign(
        {userId : user.id},
        process.env.ACCESS_TOKEN_SECRET!,
        {expiresIn: "15m"}
    )

    const refreshToken = jwt.sign(
        {userId : user.id},
        process.env.REFRESH_TOKEN_SECRET!,
        {expiresIn: "3d"}
    )

    return {
        tokens : {
            access : accessToken,
            refresh : refreshToken
        }
    }
}

export const verifyAccessToken = (token :string) => {
    return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!)
}

export const verifyRefreshToken = (token :string) => {
    return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET!)
}