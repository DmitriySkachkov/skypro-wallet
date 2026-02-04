import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Calendar from '../../components/Calendar/Calendar';
import Chart from '../../components/Chart/Chart';
import { getExpenses } from '../../services/expenses';
import './AnalyticsPage.css';

const AnalyticsPage = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    setLoading(true);
    const data = await getExpenses();
    setExpenses(data);
    setLoading(false);
  };

  const handleDateRangeSelect = (start, end) => {
    setStartDate(start);
    setEndDate(end);
  };

  const getExpensesByDateRange = (start, end) => {
    const startTime = start.getTime();
    const endTime = end.getTime();
    
    return expenses.filter(exp => {
      const expDate = new Date(exp.date);
      expDate.setHours(0, 0, 0, 0);
      const expTime = expDate.getTime();
      
      return expTime >= startTime && expTime <= endTime;
    });
  };

  const calculateCategoryTotals = (filteredExpenses) => {
    const categories = {
      'Еда': 0,
      'Транспорт': 0,
      'Жилье': 0,
      'Развлечения': 0,
      'Образование': 0,
      'Другое': 0
    };

    filteredExpenses.forEach(exp => {
      if (categories.hasOwnProperty(exp.category)) {
        categories[exp.category] += exp.amount;
      }
    });

    return [
      { label: 'Еда', value: categories['Еда'], color: '#C084FC' },
      { label: 'Транспорт', value: categories['Транспорт'], color: '#FB923C' },
      { label: 'Жилье', value: categories['Жилье'], color: '#67E8F9' },
      { label: 'Развлечения', value: categories['Развлечения'], color: '#A78BFA' },
      { label: 'Образование', value: categories['Образование'], color: '#BEF264' },
      { label: 'Другое', value: categories['Другое'], color: '#FCA5A5' }
    ];
  };

  const formatDateRange = () => {
    const startStr = startDate.toLocaleDateString('ru-RU', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
    
    const endStr = endDate.toLocaleDateString('ru-RU', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
    
    if (startDate.getTime() === endDate.getTime()) {
      return `Расходы за ${startStr}`;
    }
    
    return `Расходы за ${startStr} — ${endStr}`;
  };

  const filteredExpenses = getExpensesByDateRange(startDate, endDate);
  const chartData = calculateCategoryTotals(filteredExpenses);
  const dateRange = formatDateRange();

  return (
    <div className="analytics-page">
      <Header />
      <div className="page-container">
        <h1 className="page-title">Анализ расходов</h1>
        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : (
          <div className="analytics-grid">
            <Calendar onDateRangeSelect={handleDateRangeSelect} />
            <Chart data={chartData} dateRange={dateRange} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsPage;