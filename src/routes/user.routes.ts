import Router from "express"
import { 
    createProfileMiddleware,
    createProfileParser
} from "../middlewares/user.middleware.js"
import { ProjectsScalarFieldEnum } from "../../generated/prisma/internal/prismaNamespace.js";

const router = Router()
const files = [{name : "profile", maxCount : 1}, {name : "cover", maxCount : 1}, {name : "project", maxCount : 1}]

router.post("/profile", createProfileParser.fields(files), createProfileMiddleware, )

export default router