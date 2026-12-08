import Router from "express"
import { 
    signUpMiddleware, 
    signInMiddleware, 
    refreshTokenMiddleware, 
    verifyEmailOtpMiddleware, 
    verifyEmailResendMiddleware
} from "../middlewares/auth.middleware.js"
import { 
    signUpController, 
    signInController, 
    refreshTokenController, 
    verifyEmailController,
    resendEmailController
} from "../controllers/auth.controller.js"

const router = Router()

router.post("/signup", signUpMiddleware, signUpController)
router.post("/signin", signInMiddleware, signInController)
router.post("/refresh", refreshTokenMiddleware, refreshTokenController)
router.patch("/verify", verifyEmailOtpMiddleware, verifyEmailController)
router.patch("/email/resend", verifyEmailResendMiddleware, resendEmailController)

export default router