
import { Router } from "express";
import { register, login, forgotPassword, resetPassword,  } from "../controller/authController.js";


const authRouter = Router();



authRouter.post("/register", register);

authRouter.post("/login", login);

authRouter.post("/forgot-password", forgotPassword);

authRouter.post("/reset-password/:token", resetPassword);

export default authRouter;
