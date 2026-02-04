import { API_URL, API_ENDPOINTS } from '../config/api';

export const register = async (name, email, password) => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.REGISTER}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      return { 
        success: false, 
        message: data.message || 'Ошибка регистрации' 
      };
    }

    return { success: true };
  } catch (error) {
    return { 
      success: false, 
      message: 'Ошибка соединения с сервером' 
    };
  }
};

export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_URL}${API_ENDPOINTS.LOGIN}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      return { 
        success: false, 
        message: data.message || 'Неверный email или пароль' 
      };
    }

    if (data.token) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('currentUser', JSON.stringify({
        email: email,
        name: data.name || email
      }));
      return { success: true };
    }

    return { success: false, message: 'Ошибка авторизации' };
  } catch (error) {
    return { 
      success: false, 
      message: 'Ошибка соединения с сервером' 
    };
  }
};

export const logout = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
};

export const isAuthenticated = () => {
  return localStorage.getItem('authToken') !== null;
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

export const getAuthToken = () => {
  return localStorage.getItem('authToken');
};