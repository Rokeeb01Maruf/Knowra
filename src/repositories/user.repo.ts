import prisma from "../../config/prisma.js"
import type { createProfileType, languageType, projectType, skillType } from "../../utils/types.js"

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
                    category : {
                        connect : {
                            id : data.skills.categoryId
                        }
                    },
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
            user : {
                omit : {
                    password : true,
                    is_active : true,
                    is_email_verified : true
                }
            },
            projects : {
                omit : {
                    profile_id : true
                },
                take : 3,
                orderBy : {
                    created_at : "desc"
                }
            },
            skills : {
                include : {
                    category : true
                },
                omit : {
                    profileId : true,
                }
            },
            languages : true
        },
        omit : {
            user_id : true
        }
    })
}

export const createNewSkills = async(data :skillType)=> {
    return await prisma.skills.create({
        data : {
            name : data.name,
            category : {
                connect : {
                    id : data.categoryId
                }
            },
            level : data.level,
            profile : {
                connect : {
                    user_id : data.userId
                }
            }
        }
    })
}

export const createNewLanguage = async(data :languageType)=> {
    return await prisma.languages.create({
        data : {
            name : data.name,
            level : data.level,
            profile : {
                connect : {
                    user_id : data.userId
                }
            }
        }
    })
}

export const updateUserProfileRepo = async(userId :string, data :{}) => {
    return await prisma.profile.update({
        where : {
            user_id : userId
        },
        data : data
    })
}

export const updateUserSkillRepo = async(skillId :string, data : {}) => {
    return await prisma.skills.update({
        where : {
            id : skillId
        },
        data : data
    })
} 
export const updateUserLanguageRepo = async(languageId :string, data : {}) => {
    return await prisma.languages.update({
        where : {
            id : languageId
        },
        data : data
    })
} 

export const createNewProjectRepo = async(userId : string, data : projectType) => {
    return await prisma.projects.create({
        data : {
            profile : {
                connect : {
                    user_id : userId
                }
            },
            title : data.title,
            description : data.description,
            link : data.link,
            image_url : data.image_url
        }
    })
}

export const updateUserProjectRepo = async(projectId :string, userId : string, data : {}) => {
    return await prisma.projects.update({
        where : {
            id : projectId,
            profile : {
                user_id : userId
            }
        },
        data : data
    })
}

export const getProjectsRepo = async(profileId :string,  data:{offset :number, limit :number})=>{
    return await prisma.projects.findMany({
        where : {
            profile_id : profileId
        },
        skip : data.offset,
        take : data.limit,
        orderBy : {
            "created_at" : "desc"
        }
    })
}

export const getMyProjectsRepo = async(userId :string,  data:{offset :number, limit :number})=>{
    return await prisma.projects.findMany({
        where : {
            profile : {
                user_id : userId
            }
        },
        skip : data.offset,
        take : data.limit,
        orderBy : {
            "created_at" : "desc"
        }
    })
}

export const updateUserInfoRepo = async(userId :string, data :{}) => {
    return await prisma.users.update({
        where : {
            id : userId
        },
        data : data
    })
}