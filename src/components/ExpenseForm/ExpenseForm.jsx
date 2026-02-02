import React, { useState } from 'react';
import Button from '../Button/Button';
import './ExpenseForm.css';

const ExpenseForm = ({ onAddExpense }) => {
  const [formData, setFormData] = useState({
    description: '',
    category: 'Еда',
    date: '',
    amount: ''
  });
  
  // Состояние для ошибок валидации
  const [errors, setErrors] = useState({
    description: '',
    date: '',
    amount: ''
  });

  const categories = [
    { name: 'Еда', icon: '/icons/shopping-basket.png' },
    { name: 'Транспорт', icon: '/icons/car.png' },
    { name: 'Жилье', icon: '/icons/home.png' },
    { name: 'Развлечения', icon: '/icons/gameboy.png' },
    { name: 'Образование', icon: '/icons/mortarboard.png' },
    { name: 'Другое', icon: '/icons/google-docs.png' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Очищаем ошибку при изменении поля
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Функция валидации формы
  const validateForm = () => {
    const newErrors = {
      description: '',
      date: '',
      amount: ''
    };
    
    let isValid = true;

    // Валидация описания
    if (!formData.description.trim()) {
      newErrors.description = 'Введите описание расхода';
      isValid = false;
    } else if (formData.description.trim().length < 3) {
      newErrors.description = 'Описание должно содержать минимум 3 символа';
      isValid = false;
    } else if (formData.description.trim().length > 100) {
      newErrors.description = 'Описание не должно превышать 100 символов';
      isValid = false;
    }

    // Валидация даты
    if (!formData.date) {
      newErrors.date = 'Выберите дату расхода';
      isValid = false;
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      
      if (selectedDate > today) {
        newErrors.date = 'Дата не может быть в будущем';
        isValid = false;
      }
    }

    // Валидация суммы
    if (!formData.amount) {
      newErrors.amount = 'Введите сумму расхода';
      isValid = false;
    } else {
      const amount = parseFloat(formData.amount);
      
      if (isNaN(amount)) {
        newErrors.amount = 'Сумма должна быть числом';
        isValid = false;
      } else if (amount <= 0) {
        newErrors.amount = 'Сумма должна быть больше нуля';
        isValid = false;
      } else if (amount > 1000000) {
        newErrors.amount = 'Сумма не должна превышать 1 000 000 рублей';
        isValid = false;
      } else if (!Number.isInteger(amount * 100)) {
        newErrors.amount = 'Максимум 2 знака после запятой';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Валидация перед отправкой
    if (validateForm()) {
      onAddExpense({
        description: formData.description.trim(),
        category: formData.category,
        date: formData.date,
        amount: parseFloat(formData.amount)
      });
      
      // Сброс формы после успешного добавления
      setFormData({
        description: '',
        category: 'Еда',
        date: '',
        amount: ''
      });
      
      setErrors({
        description: '',
        date: '',
        amount: ''
      });
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Новый расход</h2>
      
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label">Описание</label>
          <input
            type="text"
            name="description"
            placeholder="Введите описание"
            value={formData.description}
            onChange={handleChange}
            className={`form-input ${errors.description ? 'form-input-error' : ''}`}
          />
          {errors.description && (
            <span className="error-text">{errors.description}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Категория</label>
          <div className="category-grid">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                className={`category-btn ${formData.category === cat.name ? 'active' : ''}`}
                onClick={() => setFormData({ ...formData, category: cat.name })}
              >
                <img src={cat.icon} alt={cat.name} className="category-icon" />
                <span className="category-name">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Дата</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            max={new Date().toISOString().split('T')[0]}
            className={`form-input ${errors.date ? 'form-input-error' : ''}`}
          />
          {errors.date && (
            <span className="error-text">{errors.date}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Сумма</label>
          <input
            type="number"
            name="amount"
            placeholder="Введите сумму"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            min="0"
            className={`form-input ${errors.amount ? 'form-input-error' : ''}`}
          />
          {errors.amount && (
            <span className="error-text">{errors.amount}</span>
          )}
        </div>

        <Button type="submit">Добавить новый расход</Button>
      </form>
    </div>
  );
};

export default ExpenseForm;