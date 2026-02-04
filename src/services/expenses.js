import { API_URL, API_ENDPOINTS, CATEGORY_MAP, CATEGORY_MAP_REVERSE } from '../config/api';
import { getAuthToken } from './auth';

const getAuthHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
};

export const getExpenses = async () => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.TRANSACTIONS}`, {
      method: 'GET',
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error('Ошибка загрузки расходов');
    }

    const data = await response.json();
    
    return data
      .filter(item => item.type === 'expense')
      .map(item => ({
        id: item.id,
        description: item.name,
        category: CATEGORY_MAP_REVERSE[item.category] || 'Другое',
        date: item.date.split('T')[0],
        amount: item.amount
      }));
  } catch (error) {
    console.error('Ошибка загрузки расходов:', error);
    return [];
  }
};

export const addExpense = async (expense) => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.TRANSACTIONS}`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        type: 'expense',
        name: expense.description,
        amount: expense.amount,
        category: CATEGORY_MAP[expense.category] || 'other',
        date: new Date(expense.date).toISOString()
      })
    });

    if (!response.ok) {
      throw new Error('Ошибка добавления расхода');
    }

    const data = await response.json();
    
    return {
      id: data.id,
      description: data.name,
      category: CATEGORY_MAP_REVERSE[data.category] || 'Другое',
      date: data.date.split('T')[0],
      amount: data.amount
    };
  } catch (error) {
    console.error('Ошибка добавления расхода:', error);
    return null;
  }
};

export const deleteExpense = async (id) => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.TRANSACTIONS}/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error('Ошибка удаления расхода');
    }

    return true;
  } catch (error) {
    console.error('Ошибка удаления расхода:', error);
    return false;
  }
};