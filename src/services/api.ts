import type { User, LoginForm, ApiResponse } from '../types';
import { sleep } from '../utils';

// 模拟 API 基础配置
const API_BASE_URL = '/api';
const MOCK_DELAY = 1000;

// 模拟用户数据
const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    role: 'admin',
    permissions: ['read', 'write', 'delete'],
  },
  {
    id: '2',
    username: 'user',
    email: 'user@example.com',
    role: 'user',
    permissions: ['read'],
  },
];

// 认证 API
export const authApi = {
  // 登录
  login: async (credentials: LoginForm): Promise<ApiResponse<{ user: User; token: string }>> => {
    await sleep(MOCK_DELAY);
    
    const { username, password } = credentials;
    
    // 简单验证
    if (
      (username === 'admin' && password === 'admin123') ||
      (username === 'user' && password === 'user123')
    ) {
      const user = mockUsers.find(u => u.username === username)!;
      const token = `mock-jwt-token-${Date.now()}`;
      
      return {
        code: 200,
        message: '登录成功',
        data: { user, token },
        success: true,
      };
    } else {
      throw new Error('用户名或密码错误');
    }
  },
  
  // 登出
  logout: async (): Promise<ApiResponse> => {
    await sleep(500);
    return {
      code: 200,
      message: '登出成功',
      data: null,
      success: true,
    };
  },
  
  // 获取用户信息
  getUserInfo: async (token: string): Promise<ApiResponse<User>> => {
    await sleep(500);
    
    // 这里应该根据 token 验证并返回用户信息
    // 暂时返回默认管理员信息
    const user = mockUsers[0];
    
    return {
      code: 200,
      message: '获取成功',
      data: user,
      success: true,
    };
  },
};

// 用户管理 API
export const userApi = {
  // 获取用户列表
  getUsers: async (params?: any): Promise<ApiResponse<{ list: User[]; total: number }>> => {
    await sleep(MOCK_DELAY);
    
    return {
      code: 200,
      message: '获取成功',
      data: {
        list: mockUsers,
        total: mockUsers.length,
      },
      success: true,
    };
  },
  
  // 创建用户
  createUser: async (userData: Omit<User, 'id'>): Promise<ApiResponse<User>> => {
    await sleep(MOCK_DELAY);
    
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
    };
    
    return {
      code: 200,
      message: '创建成功',
      data: newUser,
      success: true,
    };
  },
  
  // 更新用户
  updateUser: async (id: string, userData: Partial<User>): Promise<ApiResponse<User>> => {
    await sleep(MOCK_DELAY);
    
    const user = mockUsers.find(u => u.id === id);
    if (!user) {
      throw new Error('用户不存在');
    }
    
    const updatedUser = { ...user, ...userData };
    
    return {
      code: 200,
      message: '更新成功',
      data: updatedUser,
      success: true,
    };
  },
  
  // 删除用户
  deleteUser: async (id: string): Promise<ApiResponse> => {
    await sleep(MOCK_DELAY);
    
    return {
      code: 200,
      message: '删除成功',
      data: null,
      success: true,
    };
  },
};