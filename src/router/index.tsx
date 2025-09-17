import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '../stores';
import { routeConfig, publicRoutes } from './config';
import type { RouteConfig } from './config';

// 递归渲染路由配置
const renderRoutes = (routes: RouteConfig[]) => {
  return routes.map((route, index) => {
    if (route.index) {
      return (
        <Route
          key={route.path || index}
          index
          element={route.element}
        />
      );
    }
    
    return (
      <Route
        key={route.path || index}
        path={route.path}
        element={route.element}
      >
        {route.children && renderRoutes(route.children)}
      </Route>
    );
  });
};

const AppRouter: React.FC = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <Router>
      <Routes>
        {/* 登录路由 - 已认证时重定向到仪表盘 */}
        <Route 
          path="/login" 
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              publicRoutes.find(route => route.path === '/login')?.element
            )
          } 
        />
        
        {/* 主要应用路由 */}
        {renderRoutes(routeConfig)}
        
        {/* 404 页面 */}
        <Route 
          path="*" 
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} 
        />
      </Routes>
    </Router>
  );
};

export default AppRouter;