// src/services/api.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_CONFIG } from '../constants/config';
import { mockApi } from './mockApi';

const api = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@auth_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('@auth_token');
      await AsyncStorage.removeItem('@user_data');
    }
    return Promise.reject(error);
  }
);

if (API_CONFIG.useMock) {
  const originalPost = api.post;
  const originalGet = api.get;
  const originalPut = api.put;
  const originalDelete = api.delete;

  api.post = async (url, data, config) => {
    if (mockApi[url]?.post) return mockApi[url].post(data);
    return originalPost(url, data, config);
  };

  api.get = async (url, config) => {
    if (mockApi[url]?.get) return mockApi[url].get();
    return originalGet(url, config);
  };

  api.put = async (url, data, config) => {
    if (mockApi[url]?.put) return mockApi[url].put(data);
    return originalPut(url, data, config);
  };

  api.delete = async (url, config) => {
    if (mockApi[url]?.delete) return mockApi[url].delete();
    return originalDelete(url, config);
  };
}

export default api;