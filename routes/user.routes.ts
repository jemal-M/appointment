import { Router } from "express";
import { authMiddleware } from "../utils/auth.middleware.js";
import { createUser, forgetPassword, getUserProfile, loginUser, resetPassword } from "../controllers/userController.js";
const userRouter = Router();
userRouter.get('/profile',authMiddleware, getUserProfile);
userRouter.post('/login',loginUser);
userRouter.post('/register',createUser);
userRouter.post('/forget-password',forgetPassword)
userRouter.post('/reset-password',resetPassword);


export default userRouter;