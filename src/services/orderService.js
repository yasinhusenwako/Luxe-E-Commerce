// src/services/orderService.js
// All order API calls: checkout, order history, admin management.
import api from './api';

/**
 * Place a new order from the current user's cart.
 * The backend clears the cart upon successful order creation.
 * @param {{ street: string, city: string, state: string, zip: string, country: string }} shippingAddress
 * @returns {{ message: string, order: object }}
 */
const placeOrder = async (shippingAddress) => {
  const { data } = await api.post('/orders', { shippingAddress });
  return data;
};

/**
 * Get the authenticated user's full order history.
 * @returns {object[]} array of orders (newest first)
 */
const getMyOrders = async () => {
  const { data } = await api.get('/orders/my-orders');
  return data;
};

/**
 * Get all orders — Admin only.
 * @param {{ page?: number, limit?: number, status?: string }} params
 * @returns {{ orders: object[], total: number }}
 */
const getAllOrders = async (params = {}) => {
  const { data } = await api.get('/orders', { params });
  return data;
};

/**
 * Update an order's status — Admin only.
 * @param {string} orderId
 * @param {{ orderStatus?: string, paymentStatus?: string }} updates
 * @returns {{ message: string, order: object }}
 */
const updateOrderStatus = async (orderId, updates) => {
  const { data } = await api.put(`/orders/${orderId}/status`, updates);
  return data;
};

const orderService = {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};

export default orderService;
