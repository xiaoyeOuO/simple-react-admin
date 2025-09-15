import React from 'react';
import { Breadcrumb } from 'antd';
import { Link, useLocation } from 'react-router-dom';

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
  
  // 自动生成面包屑
  const generateBreadcrumb = () => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const items: BreadcrumbItem[] = [{ title: '首页', path: '/dashboard' }];
    
    pathSegments.forEach((segment, index) => {
      const path = '/' + pathSegments.slice(0, index + 1).join('/');
      let title = segment;
      
      // 路径名称映射
      const nameMap: Record<string, string> = {
        dashboard: '仪表板',
        users: '用户管理',
        settings: '系统设置',
      };
      
      title = nameMap[segment] || title;
      items.push({ title, path });
    });
    
    return items;
  };
  
  const breadcrumbItems = breadcrumb.length > 0 ? breadcrumb : generateBreadcrumb();
  
  return (
    <div className="mb-6">
      <Breadcrumb className="mb-4">
        {breadcrumbItems.map((item, index) => (
          <Breadcrumb.Item key={index}>
            {item.path && index < breadcrumbItems.length - 1 ? (
              <Link to={item.path}>{item.title}</Link>
            ) : (
              item.title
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