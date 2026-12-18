import Router from "express"
import { 
    createProfileMiddleware,
    createProfileParser,
    languageMiddleware,
    projectMiddleware,
    skillMiddleware,
    updateUserInfoMiddleware
} from "../middlewares/user.middleware.js"
import { authorizeUserMiddleware } from "../middlewares/auth.middleware.js"
import {
    createNewSkillController, 
    createNewLanguageController,
    createProfileController, 
    getAllSkillsCategoriesController, 
    getMyProfileController,
    getUserProfileController,
    updateUserProfile,
    updateUserSkills,
    updateUserLanguage,
    createNewProject,
    updateUserProject,
    getMyProjects,
    getProjects,
    updateUserInfo
} from "../controllers/user.controller.js";
import { paginationMiddleware } from "../middlewares/pagination.middleware.js";

const router = Router()
const files = [{name : "profile", maxCount : 1}, {name : "cover", maxCount : 1}, {name : "project", maxCount : 1}]
const updateFiles = [{name : "profile", maxCount : 1}, {name : "cover", maxCount : 1}]

router.post("/profile", createProfileParser.fields(files), createProfileMiddleware, authorizeUserMiddleware, createProfileController)
router.get("/categories", authorizeUserMiddleware, getAllSkillsCategoriesController)
router.get("/profiles/me", authorizeUserMiddleware, getMyProfileController)
router.get("/profiles/:profileId", authorizeUserMiddleware, getUserProfileController)
router.post("/skill", authorizeUserMiddleware, skillMiddleware, createNewSkillController)
router.post("/language", authorizeUserMiddleware, languageMiddleware, createNewLanguageController)
router.patch("/profile", authorizeUserMiddleware, createProfileParser.fields(updateFiles), updateUserProfile)
router.patch("/skills/:skillId", authorizeUserMiddleware, updateUserSkills)
router.patch("/languages/:languageId", authorizeUserMiddleware, updateUserLanguage)
router.post("/project", authorizeUserMiddleware, createProfileParser.single("project"), projectMiddleware, createNewProject)
router.get("/projects", authorizeUserMiddleware, paginationMiddleware, getMyProjects)
router.get("/projects/:profileId", authorizeUserMiddleware, paginationMiddleware, getProjects)
router.patch("/projects/:projectId", authorizeUserMiddleware, createProfileParser.single("project"), updateUserProject)
router.patch("/info", authorizeUserMiddleware, updateUserInfoMiddleware, updateUserInfo)

export default router