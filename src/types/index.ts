// 用户相关类型
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  role: string;
  permissions: string[];
}

// 登录表单类型
export interface LoginForm {
  username: string;
  password: string;
  remember?: boolean;
}

// API 响应类型
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  success: boolean;
}

// 菜单项类型
export interface MenuItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  path?: string;
  children?: MenuItem[];
  permission?: string;
}

// 分页类型
export interface Pagination {
  current: number;
  pageSize: number;
  total: number;
}

// 表格查询参数
export interface TableQuery {
  current: number;
  pageSize: number;
  [key: string]: any;
}