import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

// Attach the API session token (issued by our backend after Firebase login) to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('techverse_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const productsApi = {
  list: (category) => api.get('/products', { params: category ? { category } : {} }),
  get: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  remove: (id) => api.delete(`/products/${id}`),
};

export const ordersApi = {
  create: (data) => api.post('/orders', data),
  list: () => api.get('/orders'),
  get: (id) => api.get(`/orders/${id}`),
};

export const paymentsApi = {
  create: (data) => api.post('/payments/create', data),
  confirm: (data) => api.post('/payments/confirm', data),
  cancel: (data) => api.post('/payments/cancel', data),
  status: (id) => api.get(`/payments/status/${id}`),
};

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (idToken) => api.post('/auth/login', { idToken }),
  logout: () => api.post('/auth/logout'),
};

export default api;
