import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';


const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (username: string, password: string) =>
    api.post('/register', { username, password }),
  
  login: (username: string, password: string) =>
    api.post('/login', { username, password }),
};

export const postAPI = {
  createPost: (content: string) =>
    api.post('/posts', { content }),
  
  getFeed: (page: number = 1, limit: number = 10) =>
    api.get(`/feed?page=${page}&limit=${limit}`),
};

export const followAPI = {
  getUsers: () => api.get('/users'),
  
  followUser: (userId: number) =>
    api.post(`/follow/${userId}`),
  
  unfollowUser: (userId: number) =>
    api.delete(`/follow/${userId}`),
};

export default api;