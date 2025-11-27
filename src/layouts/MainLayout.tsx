import React, { useState } from 'react';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  HomeOutlined,
  TeamOutlined,
  ToolOutlined,
  ProfileOutlined,
  SecurityScanOutlined,
} from '@ant-design/icons';
import { Layout, Menu, Button, theme, Dropdown, Avatar, Space } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore, useAppStore } from '../stores';
import { TabBreadcrumb } from '../components';

const { Header, Sider, Content } = Layout;

// 一级菜单配置（顶部）
const topMenuItems = [
  {
    key: 'dashboard',
    icon: <HomeOutlined />,
    label: '首页',
  },
  {
    key: 'system',
    icon: <TeamOutlined />,
    label: '系统管理',
  },
  {
    key: 'settings',
    icon: <ToolOutlined />,
    label: '系统配置',
  },
];

// 二级菜单配置（左侧）
interface MenuItemConfig {
  key: string;
  icon: React.ReactNode;
  label: string;
}

const sideMenuConfig: Record<string, MenuItemConfig[]> = {
  dashboard: [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: '数据概览',
    },
  ],
  system: [
    {
      key: '/users',
      icon: <UserOutlined />,
      label: '用户管理',
    },
    {
      key: '/roles',
      icon: <TeamOutlined />,
      label: '角色管理',
    },
    {
      key: '/permissions',
      icon: <SecurityScanOutlined />,
      label: '权限管理',
    },
  ],
  settings: [
    {
      key: '/settings',
      icon: <SettingOutlined />,
      label: '基本设置',
    },
    {
      key: '/profile',
      icon: <ProfileOutlined />,
      label: '个人设置',
    },
  ],
};

const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const { collapsed, toggleCollapsed } = useAppStore();
  
  // 当前选中的一级菜单
  const [currentTopMenu, setCurrentTopMenu] = useState(() => {
    // 根据当前路径确定应该选中的一级菜单
    const path = location.pathname;
    if (path.includes('/users') || path.includes('/roles') || path.includes('/permissions')) {
      return 'system';
    } else if (path.includes('/settings') || path.includes('/profile')) {
      return 'settings';
    }
    return 'dashboard';
  });
  
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // 用户下拉菜单
  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人资料',
      onClick: () => {
        setCurrentTopMenu('settings');
        navigate('/profile');
      },
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '设置',
      onClick: () => {
        setCurrentTopMenu('settings');
        navigate('/settings');
      },
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: () => {
        logout();
        navigate('/login');
      },
    },
  ];

  // 处理顶部菜单点击
  const handleTopMenuClick = ({ key }: { key: string }) => {
    setCurrentTopMenu(key);
    // 导航到该一级菜单下的第一个二级菜单
    const firstSubMenu = sideMenuConfig[key]?.[0];
    if (firstSubMenu) {
      navigate(firstSubMenu.key);
    }
  };

  // 处理左侧菜单点击
  const handleSideMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  // 获取当前的二级菜单
  const currentSideMenuItems = sideMenuConfig[currentTopMenu] || [];
  
  // 将MenuItemConfig转换为Ant Design MenuItemType
  const menuItems = currentSideMenuItems.map(item => ({
    key: item.key,
    icon: item.icon,
    label: item.label,
  }));

  return (
    <Layout className="min-h-screen">
      {/* 顶部一级菜单 */}
      <Header className="bg-white shadow-sm" style={{ backgroundColor: '#ffffff', paddingLeft: 0 }}>
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center">
            {/* Logo */}
            <div 
              className="bg-blue-600 rounded flex items-center justify-center mr-6 h-8 transition-all duration-200"
              style={{ width: collapsed ? '80px' : '220px' }}
            >
              <span className="font-bold text-white text-lg">
                {collapsed ? 'A' : 'Admin'}
              </span>
            </div>
            
            {/* 一级菜单 */}
            <Menu
              theme="light"
              mode="horizontal"
              selectedKeys={[currentTopMenu]}
              items={topMenuItems}
              onClick={handleTopMenuClick}
              className="flex-1 border-0"
              style={{ backgroundColor: 'transparent' }}
            />
          </div>
          
          {/* 右侧用户信息 */}
          <Space>
            <span className="text-gray-600">欢迎回来，</span>
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              arrow
            >
              <Space className="cursor-pointer hover:bg-gray-50 px-2 py-1 rounded">
                <Avatar size="small" icon={<UserOutlined />} />
                <span>{user?.username || '用户'}</span>
              </Space>
            </Dropdown>
          </Space>
        </div>
      </Header>
      
      <Layout>
        {/* 左侧二级菜单 */}
        <Sider 
          trigger={null} 
          collapsible 
          collapsed={collapsed}
          className="bg-white shadow-md"
          style={{ backgroundColor: '#ffffff' }}
          width={220}
          collapsedWidth={80}
        >
          <div className="p-4 flex items-center justify-center">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={toggleCollapsed}
              className="w-full"
            >
              {!collapsed && <span className="ml-2">收起菜单</span>}
            </Button>
          </div>
          
          <Menu
            theme="light"
            mode="inline"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={handleSideMenuClick}
            className="border-0"
            style={{ backgroundColor: 'transparent' }}
          />
        </Sider>
        
        {/* 主内容区域 */}
        <Layout>
          {/* 标签页面包屑 */}
          <TabBreadcrumb />
          
          <Content
            style={{
              margin: '0 16px 24px 16px',
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;