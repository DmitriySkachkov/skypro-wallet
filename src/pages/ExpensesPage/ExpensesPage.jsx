import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import ExpenseTable from '../../components/ExpenseTable/ExpenseTable';
import ExpenseForm from '../../components/ExpenseForm/ExpenseForm';
import { getExpenses, addExpense, deleteExpense } from '../../services/expenses';
import './ExpensesPage.css';

const ExpensesPage = () => {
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

  const handleAddExpense = async (newExpense) => {
    const added = await addExpense(newExpense);
    if (added) {
      await loadExpenses();
    }
  };

  const handleDelete = async (id) => {
    const success = await deleteExpense(id);
    if (success) {
      await loadExpenses();
    }
  };

  return (
    <div className="expenses-page">
      <Header />
      <div className="page-container">
        <h1 className="page-title">Мои расходы</h1>
        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : (
          <div className="expenses-grid">
            <ExpenseTable expenses={expenses} onDelete={handleDelete} />
            <ExpenseForm onAddExpense={handleAddExpense} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpensesPage;