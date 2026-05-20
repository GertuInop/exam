import { prisma } from "../../lib/prisma.ts";

interface CreateRequestData {
    courseTitle: string;
    startDate: string;
    buingForm: 'CASH' | 'TRANSFER';
    userId: number;
}

interface UpdateRequestData {
    status?: 'NEW' | 'STUDING' | 'DONE';
}

class RequestService {
    async getAllRequests() {
        return await prisma.request.findMany({
            include: {
                courseRel: true,
                userRel: {
                    select: {
                        id: true,
                        login: true,
                        name: true,
                        surname: true,
                        patronymic: true,
                        email: true,
                        phone: true
                    }
                }
            },
            orderBy: {
                requestDate: 'desc'
            }
        });
    }

    async getUserRequests(userId: number) {
        return await prisma.request.findMany({
            where: {
                user: userId
            },
            include: {
                courseRel: true,
                userRel: {
                    select: {
                        id: true,
                        login: true,
                        name: true,
                        surname: true,
                        patronymic: true,
                        email: true,
                        phone: true
                    }
                }
            },
            orderBy: {
                requestDate: 'desc'
            }
        });
    }

    async getRequestById(id: number) {
        return await prisma.request.findUnique({
            where: { id },
            include: {
                courseRel: true,
                userRel: {
                    select: {
                        id: true,
                        login: true,
                        name: true,
                        surname: true,
                        patronymic: true,
                        email: true,
                        phone: true
                    }
                }
            }
        });
    }

    async createRequest(data: CreateRequestData) {
        const course = await prisma.course.findFirst({
            where: {
                title: {
                    contains: data.courseTitle,
                    mode: 'insensitive'
                }
            }
        });

        if (!course) {
            throw new Error('Курс не найден');
        }

        const code = `REQ-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

        const newRequest = await prisma.request.create({
            data: {
                code: code,
                startDate: new Date(data.startDate),
                user: data.userId,
                course: course.id,
                buingForm: data.buingForm,
                status: 'NEW',
                requestDate: new Date()
            },
            include: {
                courseRel: true,
                userRel: {
                    select: {
                        id: true,
                        login: true,
                        name: true,
                        surname: true,
                        patronymic: true,
                        email: true,
                        phone: true
                    }
                }
            }
        });

        return newRequest;
    }

    async updateRequestStatus(id: number, data: UpdateRequestData) {
        const existingRequest = await this.getRequestById(id);
        if (!existingRequest) {
            throw new Error('Заявка не найдена');
        }

        const updatedRequest = await prisma.request.update({
            where: { id },
            data: {
                status: data.status
            },
            include: {
                courseRel: true,
                userRel: {
                    select: {
                        id: true,
                        login: true,
                        name: true,
                        surname: true,
                        patronymic: true,
                        email: true,
                        phone: true
                    }
                }
            }
        });

        return updatedRequest;
    }

    async deleteRequest(id: number) {
        const existingRequest = await this.getRequestById(id);
        if (!existingRequest) {
            throw new Error('Заявка не найдена');
        }

        await prisma.request.delete({
            where: { id }
        });

        return { message: 'Заявка успешно удалена' };
    }

    async getRequestsByStatus(status: 'NEW' | 'STUDING' | 'DONE') {
        return await prisma.request.findMany({
            where: { status },
            include: {
                courseRel: true,
                userRel: {
                    select: {
                        id: true,
                        login: true,
                        name: true,
                        surname: true,
                        patronymic: true,
                        email: true,
                        phone: true
                    }
                }
            },
            orderBy: {
                requestDate: 'desc'
            }
        });
    }
}

export default new RequestService();