// src/services/authService.js
// All authentication-related API calls: register, login, profile.
import api from './api';

const TOKEN_KEY = 'luxe_jwt_token';
const USER_KEY = 'luxe_mongo_user';

// ── Helpers ──────────────────────────────────────────────────────────────
const persistSession = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
};

const getToken = () => localStorage.getItem(TOKEN_KEY);

// ── API Calls ─────────────────────────────────────────────────────────────

/**
 * Register a new user account.
 * @param {{ name: string, email: string, password: string, address?: object }} payload
 * @returns {{ token: string, user: object }}
 */
const register = async (payload) => {
  const { data } = await api.post('/auth/register', payload);
  persistSession(data.token, data.user);
  return data;
};

/**
 * Login with email and password.
 * @param {{ email: string, password: string }} credentials
 * @returns {{ token: string, user: object }}
 */
const login = async (credentials) => {
  const { data } = await api.post('/auth/login', credentials);
  persistSession(data.token, data.user);
  return data;
};

/**
 * Fetch the authenticated user's profile.
 * @returns {object} user object
 */
const getProfile = async () => {
  const { data } = await api.get('/auth/profile');
  // Update the cached user in localStorage
  localStorage.setItem(USER_KEY, JSON.stringify(data));
  return data;
};

/**
 * Log out — removes token and cached user from localStorage.
 */
const logout = () => {
  clearSession();
};

const authService = {
  register,
  login,
  logout,
  getProfile,
  getToken,
  getStoredUser,
};

export default authService;
