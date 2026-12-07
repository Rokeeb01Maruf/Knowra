import Router from "express"
import { signUpMiddleware, signInMiddleware, refreshTokenMiddleware } from "../middlewares/auth.middleware.js"
import { signUpController, signInController, refreshTokenController } from "../controllers/auth.controller.js"

const router = Router()

router.post("/signup", signUpMiddleware, signUpController)
router.post("/signin", signInMiddleware, signInController)
router.post("/refresh", refreshTokenMiddleware, refreshTokenController)

export default router