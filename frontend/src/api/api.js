import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('authToken');

export const register = async (name, email, password) => {
  const response = await axios.post(`${API_URL}/register`, { name, email, password });
  return response.data;
};

export const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  return response.data;
};

export const verifyEmail = async (token) => {
  const response = await axios.get(`${API_URL}/verify/${token}`);
  return response.data;
};

export const getProfile = async () => {
  const token = getToken();
  if (!token) {
    throw new Error('No token found');
  }
  const response = await axios.get(`${API_URL}/profile`, {
    headers: { Authorization: token }
  });
  return response.data;
};

export const logout = async () => {
  const token = getToken();
  if (!token) {
    throw new Error('No token found');
  }
  const response = await axios.post(`${API_URL}/logout`, {}, {
    headers: { Authorization: token }
  });
  return response.data;
};
