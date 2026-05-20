import api from './api';
import type { Course } from '../types';

export const courseService = {
    searchCourse: async (title: string): Promise<Course | null> => {
        try {
            console.log('Searching for course:', title);

            const response = await api.get(`/courses/search?title=${encodeURIComponent(title)}`);

            console.log('Search response:', response.data);

            if (response.data.success && response.data.data && response.data.data.length > 0) {
                return response.data.data[0];
            }

            console.log('Course not found');
            return null;
        } catch (error: any) {
            console.error('Error searching course:', error.response?.data || error.message);
            return null;
        }
    },

    getAllCourses: async (): Promise<Course[]> => {
        const response = await api.get('/courses');
        return response.data.data || response.data;
    },

    getCourseById: async (id: number): Promise<Course | null> => {
        try {
            const response = await api.get(`/courses/${id}`);
            return response.data.data || response.data;
        } catch (error) {
            console.error('Error getting course:', error);
            return null;
        }
    }
};