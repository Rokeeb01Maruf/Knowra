import Router from "express"
import { signUpMiddleware, signInMiddleware, refreshTokenMiddleware, verifyEmailOtpMiddleware } from "../middlewares/auth.middleware.js"
import { signUpController, signInController, refreshTokenController, verifyEmailController } from "../controllers/auth.controller.js"

const router = Router()

router.post("/signup", signUpMiddleware, signUpController)
router.post("/signin", signInMiddleware, signInController)
router.post("/refresh", refreshTokenMiddleware, refreshTokenController)
router.post("/verify", verifyEmailOtpMiddleware, verifyEmailController)

export default router