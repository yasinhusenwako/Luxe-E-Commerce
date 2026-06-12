// src/services/productService.js
// All product-related API calls: listing, details, CRUD, and reviews.
import api from './api';

/**
 * Fetch all products with optional filtering.
 * @param {{ category?: string, search?: string, page?: number, limit?: number }} params
 * @returns {{ products: object[], total: number, page: number, pages: number }}
 */
const getProducts = async (params = {}) => {
  const { data } = await api.get('/products', { params });
  return data;
};

/**
 * Fetch a single product by its Mongo ObjectId.
 * @param {string} productId
 * @returns {object} product
 */
const getProduct = async (productId) => {
  const { data } = await api.get(`/products/${productId}`);
  return data;
};

/**
 * Create a new product (Admin only).
 * @param {object} productData
 * @returns {object} created product
 */
const createProduct = async (productData) => {
  const { data } = await api.post('/products', productData);
  return data;
};

/**
 * Update an existing product (Admin only).
 * @param {string} productId
 * @param {object} updates
 * @returns {object} updated product
 */
const updateProduct = async (productId, updates) => {
  const { data } = await api.put(`/products/${productId}`, updates);
  return data;
};

/**
 * Delete a product (Admin only).
 * @param {string} productId
 * @returns {{ message: string }}
 */
const deleteProduct = async (productId) => {
  const { data } = await api.delete(`/products/${productId}`);
  return data;
};

/**
 * Submit a review for a product (Logged-in users).
 * @param {string} productId
 * @param {{ rating: number, comment: string }} reviewData
 * @returns {{ message: string, product: object }}
 */
const addReview = async (productId, reviewData) => {
  const { data } = await api.post(`/products/${productId}/reviews`, reviewData);
  return data;
};

const productService = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
};

export default productService;
