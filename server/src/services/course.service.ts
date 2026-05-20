import { prisma } from "../../lib/prisma.ts";

interface Course {
    title: string | undefined,
    description: string | undefined,
    price: number | undefined
};

class CourseService {
    async getAllCourses() {
        return await prisma.course.findMany();
    }

    async getCourseById(id: number) {
        return await prisma.course.findFirst({
            where: { id }
        });
    }

    async getCourseByTitle(title: string) {
        return await prisma.course.findUnique({
            where: { title }
        });
    }

    async createCourse(courseData: Course) {
        const course = await this.getCourseByTitle(courseData.title!)
        if (course)
            return 'Такой курс уже существует';

        const newCourse = await prisma.course.create({
            data: {
                title: courseData.title!,
                description: courseData.description || null,
                price: courseData.price!
            }
        })

        return newCourse
    }

    async updateCourse(id: number, courseData: Course) {
        const course = await this.getCourseByTitle(courseData.title!)
        if (course)
            return 'Такой курс уже существует';

        const updatedCourse = await prisma.course.update({
            where: {
                id
            },
            data: {
                title: courseData.title!,
                description: courseData.description || null,
                price: courseData.price!
            }
        })

        return updatedCourse
    }
}

export default new CourseService()
