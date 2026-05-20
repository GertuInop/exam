export interface User {
    id: number;
    login: string;
    name: string;
    surname: string;
    patronymic: string;
    email: string;
    phone: string;
    role: 'USER' | 'ADMIN';
}

export interface Course {
    id: number;
    title: string;
    description: string | null;
    price: number;
}

export interface Request {
    id: number;
    code: string;
    startDate: string;
    course: number;
    buingForm: 'CASH' | 'TRANSFER';
    status: 'NEW' | 'STUDING' | 'DONE';
    requestDate: string;
    courseRel?: Course;
    userRel?: User;
}

export interface Comment {
    id: number;
    user: number;
    course: number;
    description: string;
    courseRel?: Course;
    userRel?: User;
    createdAt?: string;
}

export interface AuthResponse {
    success: boolean;
    token: string;
    user: User;
}

export interface LoginData {
    login: string;
    password: string;
}

export interface RegisterData {
    login: string;
    password: string;
    name: string;
    surname: string;
    patronymic: string;
    email: string;
    phone: string;
}