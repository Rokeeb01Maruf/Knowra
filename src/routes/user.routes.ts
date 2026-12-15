import Router from "express"
import { 
    createProfileMiddleware,
    createProfileParser
} from "../middlewares/user.middleware.js"
import { authorizeUserMiddleware } from "../middlewares/auth.middleware.js"
import { 
    createProfileController, 
    getAllSkillsCategoriesController 
} from "../controllers/user.controller.js";

const router = Router()
const files = [{name : "profile", maxCount : 1}, {name : "cover", maxCount : 1}, {name : "project", maxCount : 1}]

router.post("/profile", createProfileParser.fields(files), createProfileMiddleware, authorizeUserMiddleware, createProfileController)
router.get("/categories", authorizeUserMiddleware, getAllSkillsCategoriesController)

export default router