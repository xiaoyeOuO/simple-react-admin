import React from 'react';
import { Navigate } from 'react-router-dom';
import { Login, Dashboard, Users, Roles, Permissions, Settings, Profile } from '../pages';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from '../components/ProtectedRoute';

// 路由类型定义
export interface RouteConfig {
  path: string;
  element: React.ReactNode;
  children?: RouteConfig[];
  index?: boolean;
  // 路由元数据
  meta?: {
    title?: string;
    icon?: string;
    hidden?: boolean; // 是否在菜单中隐藏
    requireAuth?: boolean; // 是否需要认证
    roles?: string[]; // 允许的角色
  };
}

// 主要路由配置
export const routeConfig: RouteConfig[] = [
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "",
        index: true,
        element: <Navigate to="/dashboard" replace />,
        meta: { hidden: true }
      },
      {
        path: "dashboard",
        element: <Dashboard />,
        meta: {
          title: '仪表盘',
          icon: 'dashboard',
          requireAuth: true
        }
      },
      {
        path: "users",
        element: <Users />,
        meta: {
          title: '用户管理',
          icon: 'user',
          requireAuth: true,
          roles: ['admin', 'user-manager']
        }
      },
      {
        path: "roles",
        element: <Roles />,
        meta: {
          title: '角色管理',
          icon: 'team',
          requireAuth: true,
          roles: ['admin']
        }
      },
      {
        path: "permissions",
        element: <Permissions />,
        meta: {
          title: '权限管理',
          icon: 'lock',
          requireAuth: true,
          roles: ['admin']
        }
      },
      {
        path: "settings",
        element: <Settings />,
        meta: {
          title: '系统设置',
          icon: 'setting',
          requireAuth: true,
          roles: ['admin']
        }
      },
      {
        path: "profile",
        element: <Profile />,
        meta: {
          title: '个人中心',
          icon: 'user',
          requireAuth: true
        }
      }
    ]
  }
];

// 公共路由（无需认证）
export const publicRoutes: RouteConfig[] = [
  {
    path: "/login",
    element: <Login />
  }
];

// 菜单项类型定义
export interface MenuItem {
  key: string;
  path: string;
  label: string;
  icon?: string;
  requireAuth?: boolean;
  roles?: string[];
  children?: MenuItem[];
}

// 工具函数：从路由配置中提取菜单项
export const getMenuItems = (routes: RouteConfig[], basePath = ''): MenuItem[] => {
  const menuItems: MenuItem[] = [];
  
  routes.forEach(route => {
    const fullPath = basePath + route.path;
    
    // 跳过隐藏的路由和索引路由
    if (route.meta?.hidden || route.index) {
      return;
    }
    
    const menuItem: MenuItem = {
      key: fullPath,
      path: fullPath,
      label: route.meta?.title || route.path,
      icon: route.meta?.icon,
      requireAuth: route.meta?.requireAuth,
      roles: route.meta?.roles
    };
    
    // 处理子路由
    if (route.children && route.children.length > 0) {
      const childItems = getMenuItems(route.children, fullPath === '/' ? '' : fullPath + '/');
      if (childItems.length > 0) {
        menuItem.children = childItems;
      }
    }
    
    menuItems.push(menuItem);
  });
  
  return menuItems;
};

// 工具函数：根据路径查找路由元数据
export const getRouteMetaByPath = (routes: RouteConfig[], targetPath: string): RouteConfig['meta'] | null => {
  for (const route of routes) {
    if (route.path === targetPath) {
      return route.meta || null;
    }
    
    if (route.children) {
      const result = getRouteMetaByPath(route.children, targetPath);
      if (result) {
        return result;
      }
    }
  }
  
  return null;
};