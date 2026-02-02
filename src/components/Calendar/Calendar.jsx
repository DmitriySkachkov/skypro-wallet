import React, { useState, useEffect } from 'react';
import './Calendar.css';

const Calendar = ({ onDateRangeSelect }) => {
  // Используем текущую дату вместо фиксированной
  const [currentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // При монтировании компонента устанавливаем текущий день как начальную дату
  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    setStartDate(today);
    setEndDate(today);
    onDateRangeSelect(today, today);
  }, []);

  const monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  const weekDays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const handleDateClick = (day, monthOffset) => {
    if (!day) return;
    
    const clickedDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + monthOffset,
      day
    );
    
    clickedDate.setHours(0, 0, 0, 0);
    
    if (!startDate || (startDate && endDate)) {
      setStartDate(clickedDate);
      setEndDate(null);
      onDateRangeSelect(clickedDate, clickedDate);
    } else if (startDate && !endDate) {
      if (clickedDate < startDate) {
        setEndDate(startDate);
        setStartDate(clickedDate);
        onDateRangeSelect(clickedDate, startDate);
      } else {
        setEndDate(clickedDate);
        onDateRangeSelect(startDate, clickedDate);
      }
    }
  };

  const isStartDate = (day, monthOffset) => {
    if (!day || !startDate) return false;
    
    const checkDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + monthOffset,
      day
    );
    checkDate.setHours(0, 0, 0, 0);
    
    return checkDate.getTime() === startDate.getTime();
  };

  const isEndDate = (day, monthOffset) => {
    if (!day || !endDate) return false;
    
    const checkDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + monthOffset,
      day
    );
    checkDate.setHours(0, 0, 0, 0);
    
    return checkDate.getTime() === endDate.getTime();
  };

  const isDateInRange = (day, monthOffset) => {
    if (!day || !startDate) return false;
    
    const checkDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + monthOffset,
      day
    );
    checkDate.setHours(0, 0, 0, 0);
    
    if (!endDate) return false;
    
    const start = Math.min(startDate.getTime(), endDate.getTime());
    const end = Math.max(startDate.getTime(), endDate.getTime());
    const current = checkDate.getTime();
    
    return current >= start && current <= end;
  };

  const renderMonth = (monthOffset) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth() + monthOffset);
    const days = getDaysInMonth(date);

    return (
      <div className="calendar-month" key={monthOffset}>
        <h4 className="month-name">
          {monthNames[date.getMonth()]} {date.getFullYear()}
        </h4>
        <div className="calendar-grid">
          {days.map((day, index) => {
            const isStart = isStartDate(day, monthOffset);
            const isEnd = isEndDate(day, monthOffset);
            const inRange = isDateInRange(day, monthOffset);
            const isActive = isStart || isEnd;
            
            return (
              <div
                key={index}
                className={`calendar-day ${isActive ? 'active' : ''} ${inRange && !isActive ? 'selected' : ''} ${!day ? 'empty' : ''}`}
                onClick={() => handleDateClick(day, monthOffset)}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="calendar">
      <div className="calendar-header">
        <h3 className="calendar-title">Период</h3>
        {startDate && endDate && (
          <p className="calendar-hint">
            {startDate.toLocaleDateString('ru-RU')} — {endDate.toLocaleDateString('ru-RU')}
          </p>
        )}
        {startDate && !endDate && (
          <p className="calendar-hint">
            Выберите конечную дату
          </p>
        )}
      </div>
      
      <div className="weekdays">
        {weekDays.map((day) => (
          <div key={day} className="weekday">{day}</div>
        ))}
      </div>

      <div className="calendar-months">
        {renderMonth(0)}
        {renderMonth(1)}
        {renderMonth(2)}
      </div>
    </div>
  );
};

export default Calendar;