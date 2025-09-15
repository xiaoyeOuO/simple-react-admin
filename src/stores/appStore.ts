import { create } from 'zustand';

interface AppState {
  // 侧边栏折叠状态
  collapsed: boolean;
  // 主题模式
  theme: 'light' | 'dark';
  // 加载状态
  loading: boolean;
  // 面包屑数据
  breadcrumb: Array<{ title: string; path?: string }>;
  
  // Actions
  toggleCollapsed: () => void;
  setCollapsed: (collapsed: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setLoading: (loading: boolean) => void;
  setBreadcrumb: (breadcrumb: Array<{ title: string; path?: string }>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  collapsed: false,
  theme: 'light',
  loading: false,
  breadcrumb: [],
  
  toggleCollapsed: () => set((state) => ({ collapsed: !state.collapsed })),
  setCollapsed: (collapsed) => set({ collapsed }),
  setTheme: (theme) => set({ theme }),
  setLoading: (loading) => set({ loading }),
  setBreadcrumb: (breadcrumb) => set({ breadcrumb }),
}));