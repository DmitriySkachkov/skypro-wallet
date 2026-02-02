import React, { useState } from 'react';
import './ExpenseTable.css';

const ExpenseTable = ({ expenses, onDelete }) => {
  const [selectedRows, setSelectedRows] = useState([]);

  // Обработка выделения строки
  const handleRowClick = (id, event) => {
    if (event.ctrlKey || event.metaKey) {
      // Множественное выделение с Ctrl/Cmd
      setSelectedRows(prev => 
        prev.includes(id) 
          ? prev.filter(rowId => rowId !== id)
          : [...prev, id]
      );
    } else {
      // Одиночное выделение
      setSelectedRows(prev => 
        prev.includes(id) && prev.length === 1 ? [] : [id]
      );
    }
  };

  return (
    <div className="table-container">
      <h2 className="table-title">Таблица расходов</h2>
      <div className="table-wrapper">
        <table className="expense-table">
          <thead>
            <tr>
              <th>Описание</th>
              <th>Категория</th>
              <th>Дата</th>
              <th>Сумма</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr 
                key={expense.id}
                className={selectedRows.includes(expense.id) ? 'selected' : ''}
                onClick={(e) => handleRowClick(expense.id, e)}
              >
                <td>{expense.description}</td>
                <td>{expense.category}</td>
                <td>{new Date(expense.date).toLocaleDateString('ru-RU')}</td>
                <td>{expense.amount} ₽</td>
                <td>
                  <button 
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation(); // Предотвращаем срабатывание выделения строки
                      onDelete(expense.id);
                    }}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseTable;