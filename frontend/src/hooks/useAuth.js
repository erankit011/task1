import { logout as logoutAPI } from '../api/api';

const TOKEN_KEY = 'authToken';

const useAuth = () => {
  const login = (token) => {
    localStorage.setItem(TOKEN_KEY, token);
  };

  const logout = async () => {
    try {
      await logoutAPI();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem(TOKEN_KEY);
    }
  };

  const isAuthenticated = () => {
    return localStorage.getItem(TOKEN_KEY) !== null;
  };

  const getToken = () => {
    return localStorage.getItem(TOKEN_KEY);
  };

  return { login, logout, isAuthenticated, getToken };
};

export default useAuth;
