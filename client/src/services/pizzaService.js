import api from './api';

export const pizzaService = {
  getAll: (params) => api.get('/pizzas', { params }),
  getFeatured: () => api.get('/pizzas/featured'),
  getById: (id) => api.get(`/pizzas/${id}`),
  create: (data) => api.post('/pizzas', data),
  update: (id, data) => api.put(`/pizzas/${id}`, data),
  delete: (id) => api.delete(`/pizzas/${id}`),
};
