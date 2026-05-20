import express from "express";
import userController from "../controllers/user.controller.ts";
import tokenService from "../services/token.service.ts";

const userRouter = express.Router()

userRouter.get('/get-all', tokenService.authenticateToken, userController.getAllUsers)
userRouter.get('/get-one/:id', tokenService.authenticateToken, userController.getUserById)
userRouter.post('/register', userController.createUser)
userRouter.put('/update/:id', tokenService.authenticateToken, userController.updateUser)
userRouter.post('/login', userController.login)

export default userRouter