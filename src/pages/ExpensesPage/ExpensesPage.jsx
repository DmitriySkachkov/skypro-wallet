import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import ExpenseTable from '../../components/ExpenseTable/ExpenseTable';
import ExpenseForm from '../../components/ExpenseForm/ExpenseForm';
import { getExpenses, addExpense, deleteExpense } from '../../services/expenses';
import './ExpensesPage.css';

const ExpensesPage = () => {
  const [expenses, setExpenses] = useState([]);

  // Загрузка расходов при монтировании компонента
  useEffect(() => {
    const loadExpenses = async () => {
      const data = await getExpenses();
      setExpenses(data);
    };
    loadExpenses();
  }, []);

  const handleAddExpense = async (newExpense) => {
    await addExpense(newExpense);
    const updatedExpenses = await getExpenses();
    setExpenses(updatedExpenses);
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    const updatedExpenses = await getExpenses();
    setExpenses(updatedExpenses);
  };

  return (
    <div className="expenses-page">
      <Header />
      <div className="page-container">
        <h1 className="page-title">Мои расходы</h1>
        <div className="expenses-grid">
          <ExpenseTable expenses={expenses} onDelete={handleDelete} />
          <ExpenseForm onAddExpense={handleAddExpense} />
        </div>
      </div>
    </div>
  );
};

export default ExpensesPage;