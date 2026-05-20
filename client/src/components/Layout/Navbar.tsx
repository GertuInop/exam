import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Navbar.css';

const Navbar: React.FC = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/requests" className="navbar-brand">
                    Корочки.есть
                </Link>

                <div className="navbar-menu">
                    <Link to="/requests" className="nav-link">Мои заявки</Link>
                    <Link to="/request-form" className="nav-link">Новая заявка</Link>
                    {isAdmin && (
                        <Link to="/admin" className="nav-link admin-link">Панель администратора</Link>
                    )}
                </div>

                <div className="navbar-user">
                    <span className="user-name">{user.surname} {user.name}</span>
                    <button onClick={handleLogout} className="logout-btn">Выйти</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;