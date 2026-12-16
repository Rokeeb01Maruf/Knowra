import Router from "express"
import { 
    createProfileMiddleware,
    createProfileParser,
    languageMiddleware,
    skillMiddleware
} from "../middlewares/user.middleware.js"
import { authorizeUserMiddleware } from "../middlewares/auth.middleware.js"
import {
    createNewSkillController, 
    createNewLanguageController,
    createProfileController, 
    getAllSkillsCategoriesController, 
    getMyProfileController,
    getUserProfileController,
    updateUserProfile
} from "../controllers/user.controller.js";

const router = Router()
const files = [{name : "profile", maxCount : 1}, {name : "cover", maxCount : 1}, {name : "project", maxCount : 1}]

router.post("/profile", createProfileParser.fields(files), createProfileMiddleware, authorizeUserMiddleware, createProfileController)
router.get("/categories", authorizeUserMiddleware, getAllSkillsCategoriesController)
router.get("/profiles/me", authorizeUserMiddleware, getMyProfileController)
router.get("/profiles/:profileId", authorizeUserMiddleware, getUserProfileController)
router.post("/skill", authorizeUserMiddleware, skillMiddleware, createNewSkillController)
router.post("/language", authorizeUserMiddleware, languageMiddleware, createNewLanguageController)
router.patch("/profile", authorizeUserMiddleware, updateUserProfile)
router.patch("/skills/:skillId", authorizeUserMiddleware, updateUserProfile)
router.patch("/languages/:languageId", authorizeUserMiddleware, updateUserProfile)

export default router