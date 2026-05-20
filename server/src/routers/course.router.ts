import { Router } from "express";
import courseController from "../controllers/course.controller.ts";
import tokenService from "../services/token.service.ts";

const courseRouter = Router();

courseRouter.get('/search', courseController.searchCourses);
courseRouter.get('/', courseController.getAllCourses);
courseRouter.get('/:id', courseController.getCourseById);
courseRouter.post('/', tokenService.authenticateToken, courseController.createCourse);
courseRouter.put('/:id', tokenService.authenticateToken, courseController.updateCourse);
courseRouter.delete('/:id', tokenService.authenticateToken, courseController.deleteCourse);

export default courseRouter;