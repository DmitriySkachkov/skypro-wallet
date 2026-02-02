import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { register } from '../../services/auth';
import './RegisterPage.css';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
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
    const result = register(formData.name, formData.email, formData.password);
    
    if (result.success) {
      navigate('/login');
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
          <h1 className="auth-title">Регистрация</h1>
          
          {error && <div className="auth-error">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <Input
              type="text"
              name="name"
              placeholder="Ева Иван"
              value={formData.name}
              onChange={handleChange}
            />
            
            <Input
              type="email"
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
            
            <Button type="submit">Зарегистрироваться</Button>
          </form>
          
          <div className="auth-footer">
            <p className="auth-hint">Уже есть аккаунт?</p>
            <Link to="/login" className="auth-link">
              Войдите здесь
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;