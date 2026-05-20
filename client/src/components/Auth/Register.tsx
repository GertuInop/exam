import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Auth.css';

const Register: React.FC = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [formData, setFormData] = useState({
        login: '',
        password: '',
        confirmPassword: '',
        name: '',
        surname: '',
        patronymic: '',
        email: '',
        phone: ''
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);

    const validateLogin = (login: string) => {
        const regex = /^[a-zA-Z0-9]{6,}$/;
        if (!login) return 'Логин обязателен';
        if (!regex.test(login)) return 'Логин должен содержать только латиницу и цифры, не менее 6 символов';
        return '';
    };

    const validatePassword = (password: string) => {
        if (!password) return 'Пароль обязателен';
        if (password.length < 8) return 'Пароль должен содержать минимум 8 символов';
        return '';
    };

    const validateName = (name: string) => {
        const regex = /^[а-яА-ЯёЁ\s]+$/;
        if (!name) return 'Поле обязательно';
        if (!regex.test(name)) return 'Только кириллица и пробелы';
        return '';
    };

    const validatePhone = (phone: string) => {
        const regex = /^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/;
        if (!phone) return 'Телефон обязателен';
        if (!regex.test(phone)) return 'Формат: 8(XXX)XXX-XX-XX';
        return '';
    };

    const validateEmail = (email: string) => {
        const regex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
        if (!email) return 'Email обязателен';
        if (!regex.test(email)) return 'Неверный формат email';
        return '';
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const newErrors: Record<string, string> = {
            login: validateLogin(formData.login),
            password: validatePassword(formData.password),
            name: validateName(formData.name),
            surname: validateName(formData.surname),
            patronymic: validateName(formData.patronymic),
            phone: validatePhone(formData.phone),
            email: validateEmail(formData.email)
        };

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Пароли не совпадают';
        }

        Object.keys(newErrors).forEach(key => {
            if (!newErrors[key]) delete newErrors[key];
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            console.log(formData)
            await register({
                login: formData.login,
                password: formData.password,
                name: formData.name,
                surname: formData.surname,
                patronymic: formData.patronymic,
                email: formData.email,
                phone: formData.phone
            });
            navigate('/requests');
        } catch (error: any) {
            setErrors({ submit: error.response?.data?.error || 'Ошибка регистрации' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Регистрация</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Логин *</label>
                        <input
                            type="text"
                            name="login"
                            value={formData.login}
                            onChange={handleChange}
                            placeholder="Только латиница и цифры, min 6 символов"
                        />
                        {errors.login && <span className="error">{errors.login}</span>}
                    </div>

                    <div className="form-group">
                        <label>Пароль *</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Минимум 8 символов"
                        />
                        {errors.password && <span className="error">{errors.password}</span>}
                    </div>

                    <div className="form-group">
                        <label>Подтверждение пароля *</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                        {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Фамилия *</label>
                            <input
                                type="text"
                                name="surname"
                                value={formData.surname}
                                onChange={handleChange}
                                placeholder="Только кириллица"
                            />
                            {errors.surname && <span className="error">{errors.surname}</span>}
                        </div>

                        <div className="form-group">
                            <label>Имя *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Только кириллица"
                            />
                            {errors.name && <span className="error">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label>Отчество *</label>
                            <input
                                type="text"
                                name="patronymic"
                                value={formData.patronymic}
                                onChange={handleChange}
                                placeholder="Только кириллица"
                            />
                            {errors.patronymic && <span className="error">{errors.patronymic}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Телефон *</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="8(XXX)XXX-XX-XX"
                        />
                        {errors.phone && <span className="error">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                        <label>Email *</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="example@mail.com"
                        />
                        {errors.email && <span className="error">{errors.email}</span>}
                    </div>

                    {errors.submit && <div className="error-message">{errors.submit}</div>}

                    <button type="submit" disabled={loading} className="btn-primary">
                        {loading ? 'Создание...' : 'Создать пользователя'}
                    </button>

                    <div className="auth-link">
                        Уже есть аккаунт? <Link to="/login">Войти</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;