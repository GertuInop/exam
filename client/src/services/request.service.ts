import api from './api';
import type { Request } from '../types';

export const requestService = {
    getUserRequests: async (): Promise<Request[]> => {
        const response = await api.get('/requests/user');
        return response.data.data;
    },

    getAllRequests: async (): Promise<Request[]> => {
        const response = await api.get('/requests');
        return response.data.data;
    },

    createRequest: async (data: {
        courseTitle: string;
        startDate: string;
        buingForm: 'CASH' | 'TRANSFER';
    }): Promise<Request> => {
        const response = await api.post('/requests', data);
        return response.data.data;
    },

    getUserComments: async (): Promise<Comment[]> => {
        const response = await api.get('/comments/user');
        return response.data.data;
    },

    getAllComments: async (): Promise<Comment[]> => {
        const response = await api.get('/comments');
        return response.data.data;
    },

    createComment: async (data: { courseId: number; description: string }): Promise<Comment> => {
        const response = await api.post('/comments', data);
        return response.data.data;
    },

    getCommentsByCourse: async (courseId: number): Promise<Comment[]> => {
        const response = await api.get(`/comments/course/${courseId}`);
        return response.data.data;
    },

    deleteComment: async (id: number): Promise<void> => {
        await api.delete(`/comments/${id}`);
    },

    updateRequestStatus: async (id: number, status: 'NEW' | 'STUDING' | 'DONE'): Promise<Request> => {
        const response = await api.patch(`/requests/${id}/status`, { status });
        return response.data.data;
    },

    getRequestById: async (id: number): Promise<Request> => {
        const response = await api.get(`/requests/${id}`);
        return response.data.data;
    },

    deleteRequest: async (id: number): Promise<void> => {
        await api.delete(`/requests/${id}`);
    },

    getRequestsByStatus: async (status: 'NEW' | 'STUDING' | 'DONE'): Promise<Request[]> => {
        const response = await api.get(`/requests/status/${status}`);
        return response.data.data;
    }
};