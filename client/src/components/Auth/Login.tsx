import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Auth.css';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const { login, user } = useAuth();
    const [formData, setFormData] = useState({
        login: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            console.log('Submitting login form');
            await login(formData);
            console.log('Login successful, navigating to /requests');
            navigate('/requests');
        } catch (error: any) {
            console.error('Login error:', error);
            setError(error.response?.data?.error || 'Неверный логин или пароль');
        } finally {
            setLoading(false);
        }
    };

    console.log('Current user in Login:', user);

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Авторизация</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Логин или Email</label>
                        <input
                            type="text"
                            value={formData.login}
                            onChange={(e) => setFormData({ ...formData, login: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Пароль</label>
                        <input
                            type="password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <button type="submit" disabled={loading} className="btn-primary">
                        {loading ? 'Вход...' : 'Войти'}
                    </button>

                    <div className="auth-link">
                        Еще не зарегистрированы? <Link to="/register">Регистрация</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;