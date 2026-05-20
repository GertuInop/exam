import api from './api';
import type { LoginData, RegisterData, AuthResponse } from '../types';

export const authService = {
    login: async (data: LoginData): Promise<AuthResponse> => {
        const response = await api.post('/user/login', data);
        return response.data;
    },

    register: async (data: RegisterData): Promise<AuthResponse> => {
        const response = await api.post('/user/register', data);
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }
};