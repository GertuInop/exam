import courseService from "../services/course.service.ts";
import { prisma } from "../../lib/prisma.ts";

class CourseController {
    async getAllCourses(req: any, res: any) {
        try {
            const courses = await courseService.getAllCourses();
            return res.status(200).json({
                success: true,
                data: courses
            });
        } catch (e: any) {
            console.error('Error getting courses:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка получения списка курсов'
            });
        }
    }

    async getCourseById(req: any, res: any) {
        try {
            const id = parseInt(req.params.id);

            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Неверный формат ID'
                });
            }

            const course = await courseService.getCourseById(id);

            if (!course) {
                return res.status(404).json({
                    success: false,
                    error: 'Курс не найден'
                });
            }

            return res.status(200).json({
                success: true,
                data: course
            });
        } catch (e: any) {
            console.error('Error getting course:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка получения курса'
            });
        }
    }

    async getCourseByTitle(req: any, res: any) {
        try {
            const { title } = req.query;

            if (!title) {
                return res.status(400).json({
                    success: false,
                    error: 'Название курса обязательно'
                });
            }

            const course = await courseService.getCourseByTitle(title);

            if (!course) {
                return res.status(404).json({
                    success: false,
                    error: 'Курс не найден'
                });
            }

            return res.status(200).json({
                success: true,
                data: course
            });
        } catch (e: any) {
            console.error('Error searching course:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка поиска курса'
            });
        }
    }

    async createCourse(req: any, res: any) {
        try {
            const { title, description, price } = req.body;

            if (!title) {
                return res.status(400).json({
                    success: false,
                    error: 'Название курса обязательно'
                });
            }

            if (!price || price <= 0) {
                return res.status(400).json({
                    success: false,
                    error: 'Цена должна быть положительным числом'
                });
            }

            const result = await courseService.createCourse({
                title,
                description,
                price
            });

            if (typeof result === 'string') {
                return res.status(400).json({
                    success: false,
                    error: result
                });
            }

            return res.status(201).json({
                success: true,
                data: result,
                message: 'Курс успешно создан'
            });
        } catch (e: any) {
            console.error('Error creating course:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка создания курса'
            });
        }
    }

    async updateCourse(req: any, res: any) {
        try {
            const id = parseInt(req.params.id);
            const { title, description, price } = req.body;

            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Неверный формат ID'
                });
            }

            const existingCourse = await courseService.getCourseById(id);
            if (!existingCourse) {
                return res.status(404).json({
                    success: false,
                    error: 'Курс не найден'
                });
            }

            if (title === undefined && price === undefined) {
                return res.status(400).json({
                    success: false,
                    error: 'Необходимо указать хотя бы одно поле для обновления'
                });
            }

            if (price !== undefined && price <= 0) {
                return res.status(400).json({
                    success: false,
                    error: 'Цена должна быть положительным числом'
                });
            }

            const result = await courseService.updateCourse(id, {
                title,
                description,
                price
            });

            if (typeof result === 'string') {
                return res.status(400).json({
                    success: false,
                    error: result
                });
            }

            return res.status(200).json({
                success: true,
                data: result,
                message: 'Курс успешно обновлен'
            });
        } catch (e: any) {
            console.error('Error updating course:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка обновления курса'
            });
        }
    }

    async deleteCourse(req: any, res: any) {
        try {
            const id = parseInt(req.params.id);

            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Неверный формат ID'
                });
            }

            const existingCourse = await courseService.getCourseById(id);
            if (!existingCourse) {
                return res.status(404).json({
                    success: false,
                    error: 'Курс не найден'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Курс успешно удален'
            });
        } catch (e: any) {
            console.error('Error deleting course:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка удаления курса'
            });
        }
    }

    async searchCourses(req: any, res: any) {
        try {
            const title = req.query.title || req.query.query;

            console.log('Search courses with title:', title);

            if (!title) {
                return res.status(400).json({
                    success: false,
                    error: 'Введите название курса для поиска'
                });
            }

            const courses = await prisma.course.findMany({
                where: {
                    title: {
                        contains: title,
                        mode: 'insensitive'
                    }
                }
            });

            console.log(`Found ${courses.length} courses`);

            return res.status(200).json({
                success: true,
                data: courses
            });
        } catch (e: any) {
            console.error('Error searching courses:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка поиска курсов: ' + e.message
            });
        }
    }
}

export default new CourseController();