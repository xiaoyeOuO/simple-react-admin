import { useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTabsStore } from '../stores/tabsStore';
import type { TabItem } from '../stores/tabsStore';
import { routeConfig, getRouteMetaByPath } from '../router/config';

export const useTabs = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    tabs,
    activeTab,
    addTab,
    removeTab,
    setActiveTab,
    removeAllTabs,
    removeOtherTabs,
    removeTabsToRight,
    removeTabsToLeft,
    updateTabHistory,
  } = useTabsStore();

  // 根据路径获取路由元数据
  const getTabInfoFromPath = useCallback((path: string): TabItem | null => {
    // 查找路由配置中的元数据
    const findRouteInConfig = (routes: typeof routeConfig, targetPath: string): any => {
      for (const route of routes) {
        if (route.path === targetPath || (route.path === '' && targetPath === '/')) {
          return route;
        }
        if (route.children) {
          const found = findRouteInConfig(route.children, targetPath.replace('/', ''));
          if (found) return found;
        }
      }
      return null;
    };

    // 移除开头的斜杠进行匹配
    const pathWithoutSlash = path.startsWith('/') ? path.slice(1) : path;
    const routeInfo = findRouteInConfig(routeConfig, pathWithoutSlash);
    
    if (routeInfo?.meta) {
      return {
        key: path,
        path: path,
        title: routeInfo.meta.title || pathWithoutSlash,
        icon: routeInfo.meta.icon,
        closable: path !== '/dashboard', // 首页不可关闭
      };
    }

    // 回退方案：使用路径名称映射
    const nameMap: Record<string, string> = {
      '/dashboard': '仪表盘',
      '/users': '用户管理',
      '/roles': '角色管理',
      '/permissions': '权限管理',
      '/settings': '系统设置',
      '/profile': '个人中心',
    };

    return {
      key: path,
      path: path,
      title: nameMap[path] || pathWithoutSlash || '未知页面',
      closable: path !== '/dashboard',
    };
  }, []);

  // 添加标签页
  const openTab = useCallback((path: string, title?: string) => {
    const tabInfo = getTabInfoFromPath(path);
    if (tabInfo) {
      if (title) {
        tabInfo.title = title;
      }
      addTab(tabInfo);
      navigate(path);  
    }
  }, [addTab, getTabInfoFromPath, navigate]);

  // 关闭标签页
  const closeTab = useCallback((key: string) => {
    const tabToClose = tabs.find(tab => tab.key === key);
    if (!tabToClose || !tabToClose.closable) {
      return;
    }

    removeTab(key);
    
    // 如果关闭的是当前活动标签，导航到新的活动标签
    if (activeTab === key) {
      const remainingTabs = tabs.filter(tab => tab.key !== key);
      if (remainingTabs.length > 0) {
        const nextTab = remainingTabs[remainingTabs.length - 1];
        navigate(nextTab.path);
      } else {
        navigate('/dashboard');
      }
    }
  }, [tabs, activeTab, removeTab, navigate]);

  // 切换标签页
  const switchTab = useCallback((key: string) => {
    const tab = tabs.find(t => t.key === key);
    if (tab) {
      setActiveTab(key);
      navigate(tab.path);
    }
  }, [tabs, setActiveTab, navigate]);

  // 关闭所有标签页
  const closeAllTabs = useCallback(() => {
    removeAllTabs();
    navigate('/dashboard');
  }, [removeAllTabs, navigate]);

  // 关闭其他标签页
  const closeOthers = useCallback((key: string) => {
    removeOtherTabs(key);
    const tab = tabs.find(t => t.key === key);
    if (tab) {
      navigate(tab.path);
    }
  }, [removeOtherTabs, tabs, navigate]);

  // 关闭右侧标签页
  const closeToRight = useCallback((key: string) => {
    removeTabsToRight(key);
    const tab = tabs.find(t => t.key === key);
    if (tab) {
      navigate(tab.path);
    }
  }, [removeTabsToRight, tabs, navigate]);

  // 关闭左侧标签页
  const closeToLeft = useCallback((key: string) => {
    removeTabsToLeft(key);
    const tab = tabs.find(t => t.key === key);
    if (tab) {
      navigate(tab.path);
    }
  }, [removeTabsToLeft, tabs, navigate]);

  // 监听路由变化，自动添加标签页
  useEffect(() => {
    const currentPath = location.pathname;
    
    // 检查当前路径是否已经在标签页中
    const existingTab = tabs.find(tab => tab.path === currentPath);
    
    if (!existingTab) {
      // 自动添加新标签页
      const tabInfo = getTabInfoFromPath(currentPath);
      if (tabInfo) {
        addTab(tabInfo);
      }
    } else {
      // 更新活动标签
      setActiveTab(existingTab.key);
    }

    // 更新历史记录
    updateTabHistory(currentPath);
  }, [location.pathname, tabs, addTab, setActiveTab, getTabInfoFromPath, updateTabHistory]);

  return {
    tabs,
    activeTab,
    openTab,
    closeTab,
    switchTab,
    closeAllTabs,
    closeOthers,
    closeToRight,
    closeToLeft,
  };
};