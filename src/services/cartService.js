// src/services/cartService.js
// All shopping-cart API calls: fetch, add, update quantity, remove.
import api from './api';

/**
 * Get the current user's cart (creates an empty cart if none exists).
 * @returns {{ _id: string, user: string, items: object[], totalPrice: number }}
 */
const getCart = async () => {
  const { data } = await api.get('/cart');
  return data;
};

/**
 * Add an item to the cart (or increment quantity if it already exists).
 * @param {string} productId
 * @param {number} quantity
 * @returns {object} updated cart
 */
const addItem = async (productId, quantity = 1) => {
  const { data } = await api.post('/cart', { productId, quantity });
  return data;
};

/**
 * Update the quantity of a specific cart item.
 * @param {string} productId
 * @param {number} quantity  — set to 0 to remove
 * @returns {object} updated cart
 */
const updateItem = async (productId, quantity) => {
  const { data } = await api.put(`/cart/items/${productId}`, { quantity });
  return data;
};

/**
 * Remove a specific item from the cart entirely.
 * @param {string} productId
 * @returns {object} updated cart
 */
const removeItem = async (productId) => {
  const { data } = await api.delete(`/cart/items/${productId}`);
  return data;
};

const cartService = {
  getCart,
  addItem,
  updateItem,
  removeItem,
};

export default cartService;
