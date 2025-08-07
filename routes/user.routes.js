import express from 'express'
import { registerUser, verifyUser,login ,getme,logoutUser, forgotPassword, resetPassword} from '../controller/user.controller.js'
import { isLoggedIn } from '../middleware/auth.middleware.js';


const router=express.Router()
router.post("/register",registerUser);
router.get("/verify/:token", verifyUser);
router.post("/login", login);
router.get("/me", isLoggedIn, getme);
router.get("/logout", isLoggedIn, logoutUser);
router.get("/forgotp", isLoggedIn, forgotPassword);
router.get("/resetp/:token", isLoggedIn, resetPassword);
export default router