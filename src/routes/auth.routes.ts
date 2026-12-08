import Router from "express"
import { 
    signUpMiddleware, 
    signInMiddleware, 
    refreshTokenMiddleware, 
    verifyEmailOtpMiddleware, 
    verifyEmailResendMiddleware,
    verifyPasswordRequest,
    verifyPasswordReset
} from "../middlewares/auth.middleware.js"
import { 
    signUpController, 
    signInController, 
    refreshTokenController, 
    verifyEmailController,
    resendEmailController,
    passwordRequestController,
    verifyPasswordOtpController,
    passwordResetController
} from "../controllers/auth.controller.js"

const router = Router()

router.post("/signup", signUpMiddleware, signUpController)
router.post("/signin", signInMiddleware, signInController)
router.post("/refresh", refreshTokenMiddleware, refreshTokenController)
router.patch("/verify", verifyEmailOtpMiddleware, verifyEmailController)
router.patch("/email/resend", verifyEmailResendMiddleware, resendEmailController)
router.post("/password/request", verifyPasswordRequest, passwordRequestController)
router.post("/password/verify", verifyEmailOtpMiddleware, verifyPasswordOtpController)
router.patch("/password/reset", verifyPasswordReset, passwordResetController)

export default router