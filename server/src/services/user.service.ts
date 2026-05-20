import { prisma } from "../../lib/prisma.ts";
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import 'dotenv/config';

interface User {
    login: string;
    name: string;
    surname: string;
    patronymic: string;
    email: string;
    phone: bigint;
    password: string;
}

interface UserResponse {
    id: number;
    login: string;
    name: string;
    surname: string;
    patronymic: string;
    email: string;
    phone: bigint;
    role: string;
}

class UserService {
    async getAllUsers(): Promise<UserResponse[]> {
        return await prisma.user.findMany({
            select: {
                id: true,
                login: true,
                name: true,
                surname: true,
                patronymic: true,
                email: true,
                phone: true,
                role: true
            }
        });
    }

    async getUserById(id: number) {
        return await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                login: true,
                name: true,
                surname: true,
                patronymic: true,
                email: true,
                phone: true,
                role: true,
                requests: true,
                coments: true
            }
        });
    }

    async getUserByLogin(login: string) {
        return await prisma.user.findUnique({
            where: { login }
        });
    }

    async getUserByEmail(email: string) {
        return await prisma.user.findUnique({
            where: { email }
        });
    }

    async createUser(userData: User) {
        const existingUserByLogin = await this.getUserByLogin(userData.login);
        if (existingUserByLogin) {
            throw new Error('Пользователь с таким логином уже существует');
        }

        const existingUserByEmail = await this.getUserByEmail(userData.email);
        if (existingUserByEmail) {
            throw new Error('Пользователь с таким email уже существует');
        }

        const hashedPassword = await argon2.hash(userData.password);

        const newUser = await prisma.user.create({
            data: {
                login: userData.login,
                name: userData.name,
                surname: userData.surname,
                patronymic: userData.patronymic,
                phone: userData.phone,
                email: userData.email,
                password: hashedPassword,
            },
            select: {
                id: true,
                login: true,
                name: true,
                surname: true,
                patronymic: true,
                email: true,
                phone: true,
                role: true
            }
        });

        return newUser;
    }

    async updateUser(id: number, userData: Partial<User>) {
        const existingUser = await this.getUserById(id);
        if (!existingUser) {
            throw new Error('Пользователь не найден');
        }

        if (userData.login) {
            const userWithSameLogin = await this.getUserByLogin(userData.login);
            if (userWithSameLogin && userWithSameLogin.id !== id) {
                throw new Error('Пользователь с таким логином уже существует');
            }
        }

        if (userData.email) {
            const userWithSameEmail = await this.getUserByEmail(userData.email);
            if (userWithSameEmail && userWithSameEmail.id !== id) {
                throw new Error('Пользователь с таким email уже существует');
            }
        }

        const updatedUser = await prisma.user.update({
            where: { id },
            data: {
                name: userData.name,
                surname: userData.surname,
                patronymic: userData.patronymic,
                phone: userData.phone,
                email: userData.email,
                login: userData.login,
            },
            select: {
                id: true,
                login: true,
                name: true,
                surname: true,
                patronymic: true,
                email: true,
                phone: true,
                role: true
            }
        });

        return updatedUser;
    }

    async deleteUser(id: number) {
        const existingUser = await this.getUserById(id);
        if (!existingUser) {
            throw new Error('Пользователь не найден');
        }

        await prisma.user.delete({
            where: { id }
        });

        return { message: 'Пользователь успешно удален' };
    }

    async login(login: string, password: string) {
        console.log('Login attempt with:', { login, password });

        if (!login || !password) {
            throw new Error('Логин и пароль обязательны');
        }

        let user = await prisma.user.findFirst({
            where: {
                OR: [
                    { login: login },
                    { email: login }
                ]
            }
        });

        console.log('Found user:', user);

        if (!user) {
            throw new Error('Пользователь с таким логином или email не найден');
        }

        const isValidPassword = await argon2.verify(user.password, password);
        if (!isValidPassword) {
            throw new Error('Неверный пароль');
        }

        const expiresIn = process.env.JWT_EXPIRES_IN || '24h';
        const jwtSecret = process.env.JWT_SECRET;

        if (!jwtSecret) {
            throw new Error('JWT_SECRET not configured');
        }

        const token = jwt.sign(
            {
                userId: user.id,
                login: user.login,
                role: user.role
            },
            jwtSecret,
            { expiresIn: expiresIn as any }
        );

        const { password: _, ...userWithoutPassword } = user;

        return {
            success: true,
            token,
            user: userWithoutPassword
        };
    }
}

export default new UserService();