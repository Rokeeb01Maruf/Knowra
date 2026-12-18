import type { Request, Response } from "express"
import { Prisma } from "../../generated/prisma/client.js"
import { 
    createNewLanguage,
    createNewProjectRepo,
    createNewSkills,
    createUserProfile, 
    getAllCategoriesRepo,
    getUserByIdRepo, 
    getUserProfileByIdRepo,
    updateUserInfoRepo
} from "../repositories/user.repo.js";
import { 
    arrangeProfileData, 
    uploadImageService,
    updateProfileData,
    updateUserSkill,
    updateUserLanguageService,
    updateProjectService,
    getProjectService,
    getMyProjectService
} from "../services/user.service.js";

export const createProfileController = async(req :Request, res :Response) => {
    const { userId } = (req as any).user
    const data = req.body
    try{
        const is_user_exist = await getUserByIdRepo(userId)
        if(is_user_exist) throw new Error("found");
        data.userId = userId

        const files = req.files as {[fieldname: string]: Express.Multer.File[]};
        const toBeUploaded :{key :string, file : Buffer, folder :string}[] = []

        if(files.profile?.[0]){
            toBeUploaded.push({
                key : "profileUrl",
                file : files.profile?.[0].buffer,
                folder : "knowra/avatars"
            })
        }
        if(files.cover?.[0]){
            toBeUploaded.push({
                key : "coverUrl",
                file : files.cover?.[0].buffer,
                folder : "knowra/covers"
            })
        }
        if(files.project?.[0]){
            toBeUploaded.push({
                key : "imageUrl",
                file : files.project?.[0].buffer,
                folder : "knowra/projects"
            })
        }

        const results = await Promise.allSettled(
            toBeUploaded.map(image => uploadImageService(image.folder, image.file))
        )

        results.forEach((result, index)=>{
            if(result.status === "fulfilled"){
                const key = toBeUploaded[index] ? toBeUploaded[index].key : undefined
                if(key){
                    data[key] = result.value.secure_url
                }
            }
        })

        const profileData = await createUserProfile(arrangeProfileData(data))
        return res.status(201).json({
            success : true,
            message : "profile created successfully",
            data : {}
        })

    }catch(error :any){
        console.log(error)
        if(error.message === "found"){
            return res.status(400).json({
                success : false,
                message : "bad request",
                errors : "a profile for this user already exists"
            })
        }
        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to create user profile"
        })
    }
}

export const getAllSkillsCategoriesController = async(req :Request, res :Response) => {
    try{
        const categories = await getAllCategoriesRepo()
        return res.status(200).json({
            success : true,
            message : "all categories fetched successfully",
            data : {
                categories : categories
            }
        })
    }catch(error :any){
        console.log(error)
        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to fetch categories"
        })
    }
}

export const getMyProfileController = async(req :Request, res :Response) => {
    const { userId } = (req as any).user

    try{
        const userProfile = await getUserProfileByIdRepo(userId)
        if(!userProfile) throw new Error("not found");
        
        return res.status(200).json({
            success : true,
            message : "user's profile retrieved successfully",
            data : userProfile
        }) 
    }catch(error :any){
        if(error.message === "not found"){
            return res.status(404).json({
                success : false,
                message : error.message,
                errors : "no users profile was found" 
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to retrieve user's data"
        })
    }
}

export const getUserProfileController = async(req :Request, res :Response) => {
    const profileId = String(req.params.profileId)

    try{
        const userProfile = await getUserProfileByIdRepo(profileId)
        if(!userProfile) throw new Error("not found");

        return res.status(200).json({
            success : true,
            message : "user's profile retrieved successfully",
            data : userProfile
        })
    }catch(error :any){
        if(error.message === "not found"){
            return res.status(404).json({
                success : false,
                message : error.message,
                errors : "user's profile was not found" 
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to retrieve user's data"
        })
    }
}

export const createNewSkillController = async(req :Request, res :Response) => {
    const data = req.body
    const { userId } = (req as any).user
    data.userId = userId
    try{
        const skill = await createNewSkills(data)
        return res.status(200).json({
            success : true,
            message : "skill created successfully",
            data : {}
        })
    }catch(error :any){
        console.log(error)
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002"){
            return res.status(400).json({
                success : false,
                message : "bad request",
                errors : "skill already exists"
            })
        }else if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025"){
            return res.status(404).json({
                success : false,
                message : "not found",
                errors : "related profile or category not found"
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to create skill"
        })
    }
}

export const createNewLanguageController = async(req :Request, res :Response) => {
    const data = req.body
    const { userId } = (req as any).user
    data.userId = userId
    try{
        const language = await createNewLanguage(data)
        return res.status(200).json({
            success : true,
            message : "language created successfully",
            data : {}
        })
    }catch(error :any){
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002"){
            return res.status(400).json({
                success : false,
                message : "bad request",
                errors : "language already exists"
            })
        }else if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025"){
            return res.status(404).json({
                success : false,
                message : "not found",
                errors : "related profile or category not found"
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to create language"
        })
    }
}

export const updateUserProfile = async (req :Request, res :Response) => {
    const data = req.body
    delete data.id
    const { userId } = (req as any).user
    try{
        const files = req.files as {[fieldname: string]: Express.Multer.File[]};
        const toBeUploaded :{key :string, file : Buffer, folder :string}[] = []

        if(files.profile?.[0]){
            toBeUploaded.push({
                key : "profile_url",
                file : files.profile?.[0].buffer,
                folder : "knowra/avatars"
            })
        }
        if(files.cover?.[0]){
            toBeUploaded.push({
                key : "cover_url",
                file : files.cover?.[0].buffer,
                folder : "knowra/covers"
            })
        }

        const results = await Promise.allSettled(
            toBeUploaded.map(image => uploadImageService(image.folder, image.file))
        )

        results.forEach((result, index)=>{
            if(result.status === "fulfilled"){
                const key = toBeUploaded[index] ? toBeUploaded[index].key : undefined
                if(key){
                    data[key] = result.value.secure_url
                }
            }
        })

        const updateProfile = await updateProfileData(userId, data)
        return res.status(200).json({
            success : true,
            message : "profile updated successfully",
            data : {}
        })
    }catch(error :any){
        console.log(error)
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025"){
            return res.status(404).json({
                success : true,
                message : "not found",
                errors : "users profile was not found"
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to update profile"
        })
    }
}

export const updateUserSkills = async(req :Request, res :Response) => {
    const data = req.body
    const skillId = String(req.params.skillId)
    try{
        const skill = await updateUserSkill(skillId, data)
        return res.status(200).json({
            success : true,
            message : "user skills updated successfully",
            data : {}
        })
    }catch(error :any){
        console.log(error)
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025"){
            return res.status(404).json({
                success : true,
                message : "not found",
                errors : "users skill was not found"
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to update skills"
        })
    }
}

export const updateUserLanguage = async(req :Request, res :Response) => {
    const data = req.body
    const languageId = String(req.params.languageId)
    try{
        const language = await updateUserLanguageService(languageId, data)
        return res.status(200).json({
            success : true,
            message : "user language updated successfully",
            data : {}
        })
    }catch(error :any){
        console.log(error)
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025"){
            return res.status(404).json({
                success : true,
                message : "not found",
                errors : "users language was not found"
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to update language"
        })
    }
}

export const createNewProject = async(req :Request, res :Response) => {
    const { userId } = (req as any).user
    const data = req.body
    try{
        if(req.file){
            const result = await uploadImageService("/project", req.file.buffer)
            data.image_url = result.secure_url
        }else{
            throw new Error("no image")
        }

        const project = await createNewProjectRepo(userId, data)
        return res.status(201).json({
            success : true,
            message : "project created successfully",
            data : {}
        })
    }catch(error :any){
        console.log(error)
        if(error.message === "no image"){
            return res.status(400).json({
                success : false,
                message : "bad request",
                errors : "please provide a valid image"
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to create new project"
        })
    }
}

export const updateUserProject = async(req :Request, res :Response) => {
    const { userId } = (req as any).user
    const data = req.body
    const projectId = String(req.params.projectId)
    try{
        if(req.file){
            const result = await uploadImageService("/project", req.file.buffer)
            data.image_url = result.secure_url
        }

        const project = await updateProjectService(projectId, userId, data)
        return res.status(201).json({
            success : true,
            message : "project updated successfully",
            data : {}
        })
    }catch(error :any){
        console.log(error)
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025"){
            return res.status(404).json({
                success : true,
                message : "not found",
                errors : "users project was not found"
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to update project"
        })
    }
}

export const getProjects = async(req :Request, res :Response) => {
    const paginations = res.locals.paginations
    const profileId = String(req.params.profileId)
    try{
        const projects = await getProjectService(profileId, paginations)
        return res.status(200).json({
            success : true,
            message : "users projects retrieved successfully",
            data : {
                projects : projects,
                paginations_data : paginations
            }
        })
    }catch(error :any){
        console.log(error)
        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to fetch profile projects"
        })
    }
}

export const getMyProjects = async(req :Request, res :Response) => {
    const paginations = res.locals.paginations
    const { userId } = (req as any).user
    try{
        const projects = await getMyProjectService(userId, paginations)
        return res.status(200).json({
            success : true,
            message : "users projects retrieved successfully",
            data : {
                projects : projects,
                paginations_data : paginations
            }
        })
    }catch(error :any){
        console.log(error)
        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to fetch users projects"
        })
    }
}

export const updateUserInfo = async (req :Request, res :Response) => {
    const { userId } = (req as any).user
    const data = req.body

    try{
        const userInfo = await updateUserInfoRepo(userId, data)
        return res.status(200).json({
            success : true,
            message : "users info updated successfully",
            data : {}
        })
    }catch(error :any){
        console.log(error)
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025"){
            return res.status(404).json({
                success : true,
                message : "not found",
                errors : "users language was not found"
            })
        }

        return res.status(500).json({
            success : false,
            message : "internal server error",
            errors : "server failed to update user info"
        })
    }
}