import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { login } from '../../services/auth';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(formData.email, formData.password);
    
    if (result.success) {
      navigate('/expenses');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page">
      {/* Минимальная шапка - только логотип */}
      <div className="auth-header">
        <div className="logo-auth">
          <img src="/icons/graphic.png" alt="Skypro.Wallet" className="logo-icon-auth" />
          <span className="logo-text">Skypro.Wallet</span>
        </div>
      </div>

      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">Вход</h1>
          
          {error && <div className="auth-error">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <Input
              type="text"
              name="email"
              placeholder="Эл. почта"
              value={formData.email}
              onChange={handleChange}
            />
            
            <Input
              type="password"
              name="password"
              placeholder="Пароль"
              value={formData.password}
              onChange={handleChange}
            />
            
            <Button type="submit">Войти</Button>
          </form>
          
          <div className="auth-footer">
            <p className="auth-hint">Нужно зарегистрироваться?</p>
            <Link to="/register" className="auth-link">
              Регистрируйтесь здесь
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;