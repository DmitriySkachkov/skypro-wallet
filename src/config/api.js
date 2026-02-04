export const API_URL = 'https://webdev-hw-api.vercel.app';

export const API_ENDPOINTS = {
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  TRANSACTIONS: '/api/transactions'
};

export const CATEGORY_MAP = {
  'Еда': 'food',
  'Транспорт': 'transport',
  'Жилье': 'housing',
  'Развлечения': 'entertainment',
  'Образование': 'education',
  'Другое': 'other'
};

export const CATEGORY_MAP_REVERSE = {
  'food': 'Еда',
  'transport': 'Транспорт',
  'housing': 'Жилье',
  'entertainment': 'Развлечения',
  'education': 'Образование',
  'other': 'Другое'
};