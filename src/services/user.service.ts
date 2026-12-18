import cloudinary from "../../config/cloudinary.js"
import type { UploadApiResponse } from "cloudinary";
import type { createProfileType, languageType, organizeProfileType, projectType, skillType } from "../../utils/types.js"
import { 
    updateUserProfileRepo, 
    updateUserSkillRepo,
    updateUserLanguageRepo, 
    updateUserProjectRepo,
    getProjectsRepo,
    getMyProjectsRepo
} from "../repositories/user.repo.js";

export const uploadImageService = (folder: string, buffer: Buffer): Promise<UploadApiResponse> => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({
            folder: folder,
            resource_type: "image"
        },
            (error, result) => {
                if (error) return reject(error)
                if (!result) return reject(new Error("cloudinary returns no uploaded result"))

                resolve(result)
            }
        ).end(buffer)
    })
}

export const arrangeProfileData = (data: organizeProfileType) => {
    if (data.project_title && data.imageUrl) {
        return {
            user_id : data.userId,
            profile_url : data.profileUrl,
            cover_url : data.coverUrl,
            bio : data.bio,
            projects: {
                title: data.project_title,
                description: data.project_description,
                link: data.project_link,
                image_url: data.imageUrl
            },
            languages: {
                name: data.language_name,
                level: data.language_level
            },
            skills: {
                categoryId: data.skill_category,
                name : data.skill_name,
                level: data.skill_level
            }
        }
    }else{
        return {
            user_id : data.userId,
            profile_url : data.profileUrl,
            cover_url : data.coverUrl,
            bio : data.bio,
            languages: {
                name: data.language_name,
                level: data.language_level
            },
            projects : undefined,
            skills: {
                categoryId: data.skill_category,
                name : data.skill_name,
                level: data.skill_level
            }
        }
    }
}

export const updateProfileData = async(userId :string, data : createProfileType)=>{
    const { id, user_id, projects, skills, languages, ...updateData } = data
    return await updateUserProfileRepo(userId, updateData)
}

export const updateUserSkill = async(skillId :string, data :skillType) => {
    const { id, created_at, category, updated_at, profileId, profile,  ...updateSkill } = data
    return await updateUserSkillRepo(skillId, updateSkill)
}

export const updateUserLanguageService = async(languageId :string, data :languageType) => {
    const { id, created_at, updated_at, profileId, profile,  ...updateLanguage } = data
    return await updateUserLanguageRepo(languageId, updateLanguage)
}

export const updateProjectService = async(projectId :string, userId :string, data :projectType) => {
    const { id, created_at, updated_at, profile, profile_id, ...updateData } = data

    return await updateUserProjectRepo(projectId, userId, updateData)
}

export const getProjectService = async(profileId :string, paginations :{page :number, limit :number})=>{
    const offset = (paginations.page - 1) * paginations.limit

    return await getProjectsRepo(profileId, {limit : paginations.limit, offset : offset})
}

export const getMyProjectService = async(userId :string, paginations :{page :number, limit :number})=>{
    const offset = (paginations.page - 1) * paginations.limit

    return await getMyProjectsRepo(userId, {limit : paginations.limit, offset : offset})
}