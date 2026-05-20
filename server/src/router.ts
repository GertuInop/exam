import express from "express";
import userRouter from "./routers/user.router.ts";
import courseRouter from "./routers/course.router.ts";
import requestRouter from "./routers/request.router.ts";

const router = express()

router.use('/user', userRouter)
router.use('/courses', courseRouter)
router.use('/requests', requestRouter)

export default router