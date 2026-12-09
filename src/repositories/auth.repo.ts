import prisma from "../../config/prisma.js"
import redis from "../../config/redis.js"
import type{ userType } from "../../utils/types.js"

export const storeUserData = async(user :userType)=> {
    return await prisma.users.create({
        data : user,
        select : {
            id : true,
            first_name : true,
            email : true
        }
    })
}

export const getUserByEmail = async(email :string)=> {
    return await prisma.users.findFirst({
        where : {
            email : email
        },
        select : {
            id : true,
            password : true,
            is_active : true,
            is_email_verified : true
        }
    })
}

export const getUserByEmailRepo = async(email :string)=> {
    return await prisma.users.findFirst({
        where : {
            email : email
        },
        omit : {
            password : true
        }
    })
}

export const getUserById = async(id :string)=> {
    return await prisma.users.findFirst({
        where : {
            id : id
        },
        omit : {
            password : true
        }
    })
}

export const storeRefreshToken = async(data :{userId :string, token : string}) => {
    return await prisma.refresh.upsert({
        where : {
            userId : data.userId
        },

        update : {
            token : data.token
        },

        create : {
            userId : data.userId,
            token : data.token
        }
    })
}

export const getRefreshToken = async(userId :string) => {
    return await prisma.refresh.findFirst({
        where : {
            userId : userId
        }
    })
}

export const storeOtp = async(userId :string, code :string, type :string) => {
    return await redis.set(
        `${type}${userId}`, 
        code,
        { EX : 300}
    )
}

export const retrieveOtp = async(userId :string, type :string) => {
    return await redis.get(`${type}${userId}`)
}

export const otpTimeLeft = async(userId :string, type :string) => {
    return await redis.ttl(`${type}${userId}`)
}

export const deleteOtp = async(userId :string, type :string) => {
    return await redis.del(`${type}${userId}`)
}

export const updateUser = async(userId :string, data :object) => {
    const user = await prisma.users.update({
        where : {
            id : userId
        },
        data : data,
        omit: {
            password : true
        }
    })
    return user
}

export const storePasswordToken = async(userId :string, token :string, expiresAt :Date) =>{
    return await prisma.token.upsert({
        where : {
            user_id : userId,
            token_type : "password"
        },
        update : {
            token : token,
            is_used : false,
            expires_at : expiresAt
        },
        create : {
            user_id : userId,
            token : token,
            token_type : "password",
            expires_at : expiresAt
        }
    })
}

export const getToken = async(token :string) => {
    return await prisma.token.findFirst({
        where : {
            token : token,
            token_type : "password"
        }
    })
}

export const useToken = async(id :string, password :string) => {
    return await prisma.token.update({
        where : {
            id : id
        },
        data : {
            is_used : true,
            users : {
                update : {
                    password : password
                }
            }
        }
    })
}

export const getUserByIdWithPassword = async(userId :string) => {
    return await prisma.users.findFirst({
        where : {
            id : userId
        }
    })
}