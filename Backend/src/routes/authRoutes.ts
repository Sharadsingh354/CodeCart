import express  from "express";
import { userLogIn, userOtpVerification, userSignUp } from "../controllers/authController.js";
import { inputValidator } from "../middlewares/inputValidator.js";
import z from "zod";

const router = express.Router();

const userSignUpSchema = z.object({
    email: z.email(),
    username: z.string().min(3).max(50),
    name: z.string().min(1).max(100),
    password: z.string().min(3)
});

const userOtpVerificationSchema = z.object({
    email: z.email(),
    otp: z.string().length(6)
});

const userLogInSchema = z.object({
    email: z.email(),
    password: z.string().min(3)
});

router.post('/user/signup',inputValidator(userSignUpSchema), userSignUp);
router.post('/user/otp', inputValidator(userOtpVerificationSchema), userOtpVerification);
router.post('/user/login', inputValidator(userLogInSchema), userLogIn);

export default router;