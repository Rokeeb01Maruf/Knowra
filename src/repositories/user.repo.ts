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
    console.log(data)
    return await prisma.profile.create({
        data : {
            user_id : data.user_id,
            cover_url : data.cover_url,
            profile_url : data.profile_url,
            bio : data.bio,
            ...(data.projects ? { projects : { create : {
                title : data.projects.title,
                link : data.projects.link,
                image_url : data.projects.image_url,
                description : data.projects.description
            }}} : {}),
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

export const getUserProfileByIdRepo = async(userId :string)=>{
    return await prisma.profile.findFirst({
        where : {
            user_id : userId
        },
        include : {
            user : true,
            projects : true,
            skills : true,
            languages : true
        }
    })
}