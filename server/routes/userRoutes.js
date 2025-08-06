import express from 'express'
import userAuth from '../middlewares/Auth.js';
import {registerUser,loginUser, UserCredit, paymentRazorpay} from '../controllers/UserController.js'

const userRouter=express.Router();
userRouter.post("/register",registerUser)
userRouter.post("/login",loginUser)
userRouter.get("/credits",userAuth,UserCredit)
userRouter.post("/pay",userAuth,paymentRazorpay)

export default userRouter;