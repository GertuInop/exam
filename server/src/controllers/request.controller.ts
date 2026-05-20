import requestService from "../services/request.service.ts";

class RequestController {
    async getAllRequests(req: any, res: any) {
        try {
            const requests = await requestService.getAllRequests();
            return res.status(200).json({
                success: true,
                data: requests
            });
        } catch (e: any) {
            console.error('Error getting requests:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка получения списка заявок'
            });
        }
    }

    async getUserRequests(req: any, res: any) {
        try {
            const userId = req.user.userId;
            const requests = await requestService.getUserRequests(userId);
            return res.status(200).json({
                success: true,
                data: requests
            });
        } catch (e: any) {
            console.error('Error getting user requests:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка получения ваших заявок'
            });
        }
    }

    async getRequestById(req: any, res: any) {
        try {
            const id = parseInt(req.params.id);

            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Неверный формат ID'
                });
            }

            const request = await requestService.getRequestById(id);

            if (!request) {
                return res.status(404).json({
                    success: false,
                    error: 'Заявка не найдена'
                });
            }

            const userId = req.user.userId;
            const userRole = req.user.role;

            if (userRole !== 'ADMIN' && request.user !== userId) {
                return res.status(403).json({
                    success: false,
                    error: 'Нет доступа к этой заявке'
                });
            }

            return res.status(200).json({
                success: true,
                data: request
            });
        } catch (e: any) {
            console.error('Error getting request:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка получения заявки'
            });
        }
    }

    async createRequest(req: any, res: any) {
        try {
            const { courseTitle, startDate, buingForm } = req.body;
            const userId = req.user.userId;

            console.log('Creating request:', { courseTitle, startDate, buingForm, userId });

            if (!courseTitle) {
                return res.status(400).json({
                    success: false,
                    error: 'Название курса обязательно'
                });
            }

            if (!startDate) {
                return res.status(400).json({
                    success: false,
                    error: 'Дата начала обучения обязательна'
                });
            }

            if (!buingForm) {
                return res.status(400).json({
                    success: false,
                    error: 'Способ оплаты обязателен'
                });
            }

            const selectedDate = new Date(startDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                return res.status(400).json({
                    success: false,
                    error: 'Дата начала не может быть в прошлом'
                });
            }

            const newRequest = await requestService.createRequest({
                courseTitle,
                startDate,
                buingForm,
                userId
            });

            return res.status(201).json({
                success: true,
                data: newRequest,
                message: 'Заявка успешно создана'
            });
        } catch (e: any) {
            console.error('Error creating request:', e);
            return res.status(400).json({
                success: false,
                error: e.message || 'Ошибка создания заявки'
            });
        }
    }

    async updateRequestStatus(req: any, res: any) {
        try {
            const id = parseInt(req.params.id);
            const { status } = req.body;

            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Неверный формат ID'
                });
            }

            if (!status) {
                return res.status(400).json({
                    success: false,
                    error: 'Статус обязателен'
                });
            }

            if (!['NEW', 'STUDING', 'DONE'].includes(status)) {
                return res.status(400).json({
                    success: false,
                    error: 'Неверный статус'
                });
            }

            const updatedRequest = await requestService.updateRequestStatus(id, { status });

            return res.status(200).json({
                success: true,
                data: updatedRequest,
                message: 'Статус заявки обновлен'
            });
        } catch (e: any) {
            console.error('Error updating request status:', e);
            return res.status(400).json({
                success: false,
                error: e.message || 'Ошибка обновления статуса заявки'
            });
        }
    }

    async deleteRequest(req: any, res: any) {
        try {
            const id = parseInt(req.params.id);

            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Неверный формат ID'
                });
            }

            await requestService.deleteRequest(id);

            return res.status(200).json({
                success: true,
                message: 'Заявка успешно удалена'
            });
        } catch (e: any) {
            console.error('Error deleting request:', e);
            return res.status(400).json({
                success: false,
                error: e.message || 'Ошибка удаления заявки'
            });
        }
    }

    async getRequestsByStatus(req: any, res: any) {
        try {
            const { status } = req.params;

            if (!['NEW', 'STUDING', 'DONE'].includes(status)) {
                return res.status(400).json({
                    success: false,
                    error: 'Неверный статус'
                });
            }

            const requests = await requestService.getRequestsByStatus(status as any);

            return res.status(200).json({
                success: true,
                data: requests
            });
        } catch (e: any) {
            console.error('Error getting requests by status:', e);
            return res.status(500).json({
                success: false,
                error: 'Ошибка получения заявок'
            });
        }
    }
}

export default new RequestController();