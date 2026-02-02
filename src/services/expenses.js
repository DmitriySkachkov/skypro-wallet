import { getCurrentUser } from './auth';

// Получение ключа для localStorage с привязкой к пользователю
const getExpensesKey = () => {
  const user = getCurrentUser();
  if (!user) return null;
  return `expenses_${user.id}`;
};

// Загрузка расходов из JSON файла (только при первом запуске)
const loadInitialExpenses = async () => {
  try {
    const response = await fetch('/data/expenses.json');
    const data = await response.json();
    return data.expenses;
  } catch (error) {
    console.error('Ошибка загрузки начальных расходов:', error);
    return [];
  }
};

// Получение расходов текущего пользователя
export const getExpenses = async () => {
  const key = getExpensesKey();
  if (!key) return [];
  
  const localExpenses = localStorage.getItem(key);
  
  // Если у пользователя уже есть расходы в localStorage, используем их
  if (localExpenses) {
    return JSON.parse(localExpenses);
  }
  
  // Для нового пользователя возвращаем пустой массив
  // Начальные данные из JSON НЕ загружаются автоматически
  return [];
};

// Добавление нового расхода
export const addExpense = async (expense) => {
  const key = getExpensesKey();
  if (!key) return null;
  
  const expenses = await getExpenses();
  const newExpense = {
    id: Date.now(),
    ...expense,
    date: expense.date
  };
  expenses.push(newExpense);
  localStorage.setItem(key, JSON.stringify(expenses));
  return newExpense;
};

// Удаление расхода
export const deleteExpense = async (id) => {
  const key = getExpensesKey();
  if (!key) return;
  
  const expenses = await getExpenses();
  const filtered = expenses.filter(e => e.id !== id);
  localStorage.setItem(key, JSON.stringify(filtered));
};

// Функция для загрузки тестовых данных (вызывается вручную если нужно)
export const loadTestData = async () => {
  const key = getExpensesKey();
  if (!key) return false;
  
  const initialExpenses = await loadInitialExpenses();
  localStorage.setItem(key, JSON.stringify(initialExpenses));
  return true;
};