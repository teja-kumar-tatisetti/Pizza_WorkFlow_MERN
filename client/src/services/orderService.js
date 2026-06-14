import api from './api';

export const orderService = {
  create: (data) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my-orders'),
  getById: (id) => api.get(`/orders/${id}`),
  getAll: (params) => api.get('/orders/all', { params }),
  updateStatus: (id, status, note) => api.put(`/orders/${id}/status`, { status, note }),
  getStats: () => api.get('/orders/stats'),
};
