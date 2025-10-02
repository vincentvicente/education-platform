import api from './api';

export interface UserRegisterData {
  name: string;
  email: string;
  phoneNumber: string;
  password: string;
  wechatId?: string;
  isWechatOnly?: boolean;
}

export interface UserLoginData {
  username: string;
  password: string;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  isWechatOnly?: boolean;
}

export interface AuthResponse {
  token: string;
  type: string;
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
}

const authService = {
  // 用户注册
  register: async (userData: UserRegisterData): Promise<AuthResponse> => {
    try {
      console.log('尝试注册用户:', userData);
      
      const response = await api.post<AuthResponse>('/auth/register', userData);
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify({
          id: response.data.id,
          name: response.data.name,
          email: response.data.email,
          phoneNumber: response.data.phoneNumber
        }));
      }
      
      return response.data;
    } catch (error: any) {
      console.error('注册失败:', error);
      throw error.response?.data || error;
    }
  },
  
  // 用户登录
  login: async (credentials: UserLoginData): Promise<AuthResponse> => {
    try {
      console.log('尝试登录:', credentials);
      
      const response = await api.post<AuthResponse>('/auth/login', credentials);
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify({
          id: response.data.id,
          name: response.data.name,
          email: response.data.email,
          phoneNumber: response.data.phoneNumber
        }));
      }
      
      return response.data;
    } catch (error: any) {
      console.error('登录失败:', error);
      throw error.response?.data || { message: '登录失败，请检查您的账号和密码' };
    }
  },
  
  // 获取当前登录用户信息
  getCurrentUser: async (): Promise<UserResponse> => {
    try {
      // 调用真实后端API
      const response = await api.get<{ user: UserResponse }>('/auth/me');
      return response.data.user;
    } catch (error) {
      console.error('获取用户信息失败:', error);
      // 如果API调用失败，尝试从localStorage获取
      const userStr = localStorage.getItem('user');
      if (!userStr) {
        throw new Error('未找到用户信息');
      }
      return JSON.parse(userStr) as UserResponse;
    }
  },
  
  // 注销
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  
  // 检查用户是否已登录
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  },
  
  // 获取本地存储的用户信息
  getUser: (): UserResponse | null => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }
};

export default authService;
