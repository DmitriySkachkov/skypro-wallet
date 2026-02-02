import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { logout } from '../../services/auth';
import './Header.css';

const Header = ({ minimal = false }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Минимальная версия - только логотип (для страниц авторизации/регистрации)
  if (minimal) {
    return (
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <img src="/icons/graphic.png" alt="Skypro.Wallet" className="logo-icon" />
            <span className="logo-text">Skypro.Wallet</span>
          </div>
        </div>
      </header>
    );
  }

  // Полная версия - логотип + навигация + выход
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src="/icons/graphic.png" alt="Skypro.Wallet" className="logo-icon" />
          <span className="logo-text">Skypro.Wallet</span>
        </div>
        <nav className="nav">
          <Link 
            to="/expenses" 
            className={location.pathname === '/expenses' ? 'nav-link active' : 'nav-link'}
          >
            Мои расходы
          </Link>
          <Link 
            to="/analytics" 
            className={location.pathname === '/analytics' ? 'nav-link active' : 'nav-link'}
          >
            Анализ расходов
          </Link>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>Выйти</button>
      </div>
    </header>
  );
};

export default Header;