import prisma from "../../config/prisma.js"
import { prismaVersion } from "../../generated/prisma/internal/prismaNamespace.js";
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
        data : {
            user_id : data.user_id,
            cover_url : data.cover_url,
            profile_url : data.cover_url,
            bio : data.bio,
            projects : {
                create : {
                    title : data.projects.title,
                    description : data.projects.description,
                    link : data.projects.link,
                    image_url : data.projects.image_url
                }
            },
            skills : {
                create : {
                    name : data.skills.name,
                    categoryId : data.skills.categoryId,
                    level : data.skills.level
                }
            },
            languages : {
                create : {
                    name : data.languages.name,
                    level : data.languages.level
                }
            }
        }
    })
}

export const getAllCategoriesRepo = async() => {
    return await prisma.categories.findMany()
}