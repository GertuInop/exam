import api from './api';

export interface User {
    login: string | undefined,
    name: string | undefined,
    surname: string | undefined,
    patronymic: string | undefined,
    email: string | undefined,
    phone: bigint | undefined,
    password: string | undefined,
}

export const userService = {
    getUsers: async (): Promise<User[]> => {
        const response = await api.get('/user');
        return response.data;
    },

    getUserById: async (id: number): Promise<User> => {
        const response = await api.get(`/user/${id}`);
        return response.data;
    },

    updateUser: async (id: number, data: Partial<User>): Promise<User> => {
        const response = await api.put(`/user/${id}`, data);
        return response.data;
    }
};