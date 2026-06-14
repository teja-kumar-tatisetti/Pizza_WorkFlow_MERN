import api from './api';

export const paymentService = {
  createOrder: (amount) => api.post('/payments/create-order', { amount }),
  verifyPayment: (data) => api.post('/payments/verify', data),
  validateCoupon: (code, orderAmount) => api.post('/coupons/validate', { code, orderAmount }),
};
