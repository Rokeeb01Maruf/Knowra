import prisma from "../../config/prisma.js"
import type { createProfileType } from "../../utils/types.js"

export const getUserByIdRepo = async(userId :string) => {
    return await prisma.profile.findFirst({
        where : {
            user_id : userId
        }
    })
}

export const createUserProfile = async(data :createProfileType) => {
    return await prisma.profile.create({
        data : data
    })
}