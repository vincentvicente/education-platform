import axios from 'axios';

// 创建一个axios实例
const api = axios.create({
  baseURL: 'http://localhost:8081/api', 
  timeout: 10000, 
  headers: {
    'Content-Type': 'application/json',
  },
});

// 添加请求拦截器 - 用于添加认证token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 添加响应拦截器 - 统一处理响应错误
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // 处理401未授权错误
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

export default api;
