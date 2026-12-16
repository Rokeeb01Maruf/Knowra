import Router from "express"
import { 
    createProfileMiddleware,
    createProfileParser
} from "../middlewares/user.middleware.js"
import { authorizeUserMiddleware } from "../middlewares/auth.middleware.js"
import {
    createNewSkillController, 
    createNewLanguageController,
    createProfileController, 
    getAllSkillsCategoriesController, 
    getMyProfileController,
    getUserProfileController
} from "../controllers/user.controller.js";

const router = Router()
const files = [{name : "profile", maxCount : 1}, {name : "cover", maxCount : 1}, {name : "project", maxCount : 1}]

router.post("/profile", createProfileParser.fields(files), createProfileMiddleware, authorizeUserMiddleware, createProfileController)
router.get("/categories", authorizeUserMiddleware, getAllSkillsCategoriesController)
router.get("/profiles/me", authorizeUserMiddleware, getMyProfileController)
router.get("/profiles/:profileId", authorizeUserMiddleware, getUserProfileController)
router.post("/skill", authorizeUserMiddleware, createNewSkillController)
router.post("/language", authorizeUserMiddleware, createNewLanguageController)

export default router