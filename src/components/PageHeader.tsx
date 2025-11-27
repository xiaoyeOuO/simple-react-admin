import React from 'react';
import { Breadcrumb } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { useTabs } from '../hooks';

interface BreadcrumbItem {
  title: string;
  path?: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumb?: BreadcrumbItem[];
  extra?: React.ReactNode;
  children?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({ 
  title, 
  breadcrumb = [], 
  extra,
  children 
}) => {
  const location = useLocation();
  const { openTab } = useTabs();
  
  // 自动生成面包屑
  const generateBreadcrumb = () => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const items: BreadcrumbItem[] = [{ title: '首页', path: '/dashboard' }];
    
    pathSegments.forEach((segment, index) => {
      const path = '/' + pathSegments.slice(0, index + 1).join('/');
      let segmentTitle = segment;
      
      // 路径名称映射
      const nameMap: Record<string, string> = {
        dashboard: '仪表盘',
        users: '用户管理',
        roles: '角色管理',
        permissions: '权限管理',
        settings: '系统设置',
        profile: '个人中心',
      };
      
      segmentTitle = nameMap[segment] || segmentTitle;
      items.push({ title: segmentTitle, path });
    });
    
    return items;
  };
  
  const breadcrumbItems = breadcrumb.length > 0 ? breadcrumb : generateBreadcrumb();
  
  // 处理面包屑点击，通过标签页系统打开
  const handleBreadcrumbClick = (path: string, itemTitle: string) => {
    if (path) {
      openTab(path, itemTitle);
    }
  };
  
  return (
    <div className="mb-6">
      <Breadcrumb className="mb-4">
        {breadcrumbItems.map((item, index) => (
          <Breadcrumb.Item key={index}>
            {item.path && index < breadcrumbItems.length - 1 ? (
              <span 
                className="cursor-pointer hover:text-blue-600 transition-colors"
                onClick={() => handleBreadcrumbClick(item.path!, item.title)}
              >
                {item.title}
              </span>
            ) : (
              <span className="text-gray-800 font-medium">{item.title}</span>
            )}
          </Breadcrumb.Item>
        ))}
      </Breadcrumb>
      
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800 m-0">{title}</h1>
        {extra && <div>{extra}</div>}
      </div>
      
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
};

export default PageHeader;