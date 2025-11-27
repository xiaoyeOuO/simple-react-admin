import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface TabItem {
  key: string;
  path: string;
  title: string;
  icon?: string;
  closable?: boolean;
}

interface TabsState {
  tabs: TabItem[];
  activeTab: string;
  history: string[]; // 访问历史，用于关闭标签后回退
}

interface TabsActions {
  addTab: (tab: TabItem) => void;
  removeTab: (key: string) => void;
  setActiveTab: (key: string) => void;
  removeAllTabs: () => void;
  removeOtherTabs: (key: string) => void;
  removeTabsToRight: (key: string) => void;
  removeTabsToLeft: (key: string) => void;
  getNextActiveTab: (removedKey: string) => string;
  updateTabHistory: (path: string) => void;
}

type TabsStore = TabsState & TabsActions;

const initialState: TabsState = {
  tabs: [
    {
      key: '/dashboard',
      path: '/dashboard',
      title: '仪表盘',
      icon: 'dashboard',
      closable: false, // 首页不可关闭
    }
  ],
  activeTab: '/dashboard',
  history: ['/dashboard'],
};

export const useTabsStore = create<TabsStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      addTab: (tab: TabItem) => {
        set((state) => {
          const existingTab = state.tabs.find(t => t.key === tab.key);
          if (existingTab) {
            // 标签已存在，只更新activeTab和历史
            return {
              ...state,
              activeTab: tab.key,
              history: state.history.filter(h => h !== tab.path).concat(tab.path),
            };
          }

          // 新增标签
          return {
            ...state,
            tabs: [...state.tabs, { ...tab, closable: tab.closable !== false }],
            activeTab: tab.key,
            history: state.history.filter(h => h !== tab.path).concat(tab.path),
          };
        });
      },

      removeTab: (key: string) => {
        set((state) => {
          const newTabs = state.tabs.filter(tab => tab.key !== key);
          const removedTab = state.tabs.find(tab => tab.key === key);
          
          if (!removedTab || newTabs.length === 0) {
            return state;
          }

          // 更新历史记录
          const newHistory = state.history.filter(h => h !== removedTab.path);
          
          // 确定新的活动标签
          let newActiveTab = state.activeTab;
          if (state.activeTab === key) {
            newActiveTab = get().getNextActiveTab(key);
          }

          return {
            ...state,
            tabs: newTabs,
            activeTab: newActiveTab,
            history: newHistory,
          };
        });
      },

      setActiveTab: (key: string) => {
        set((state) => {
          const tab = state.tabs.find(t => t.key === key);
          if (!tab) return state;

          return {
            ...state,
            activeTab: key,
            history: state.history.filter(h => h !== tab.path).concat(tab.path),
          };
        });
      },

      removeAllTabs: () => {
        set((state) => ({
          ...state,
          tabs: state.tabs.filter(tab => !tab.closable),
          activeTab: '/dashboard',
          history: ['/dashboard'],
        }));
      },

      removeOtherTabs: (key: string) => {
        set((state) => {
          const keepTab = state.tabs.find(tab => tab.key === key);
          const homeTab = state.tabs.find(tab => !tab.closable);
          
          if (!keepTab) return state;

          const newTabs = [homeTab, keepTab].filter(Boolean) as TabItem[];
          
          return {
            ...state,
            tabs: newTabs,
            activeTab: key,
            history: [homeTab?.path, keepTab.path].filter(Boolean) as string[],
          };
        });
      },

      removeTabsToRight: (key: string) => {
        set((state) => {
          const currentIndex = state.tabs.findIndex(tab => tab.key === key);
          if (currentIndex === -1) return state;

          const newTabs = state.tabs.slice(0, currentIndex + 1);
          const removedPaths = state.tabs.slice(currentIndex + 1).map(tab => tab.path);
          
          return {
            ...state,
            tabs: newTabs,
            activeTab: key,
            history: state.history.filter(h => !removedPaths.includes(h)),
          };
        });
      },

      removeTabsToLeft: (key: string) => {
        set((state) => {
          const currentIndex = state.tabs.findIndex(tab => tab.key === key);
          if (currentIndex === -1) return state;

          // 保留首页和当前标签右侧的所有标签
          const homeTab = state.tabs.find(tab => !tab.closable);
          const rightTabs = state.tabs.slice(currentIndex);
          const removedPaths = state.tabs.slice(0, currentIndex)
            .filter(tab => tab.closable)
            .map(tab => tab.path);

          const newTabs = homeTab ? [homeTab, ...rightTabs.filter(tab => tab.key !== homeTab.key)] : rightTabs;
          
          return {
            ...state,
            tabs: newTabs,
            activeTab: key,
            history: state.history.filter(h => !removedPaths.includes(h)),
          };
        });
      },

      getNextActiveTab: (removedKey: string) => {
        const state = get();
        const removedIndex = state.tabs.findIndex(tab => tab.key === removedKey);
        const remainingTabs = state.tabs.filter(tab => tab.key !== removedKey);
        
        if (remainingTabs.length === 0) {
          return '/dashboard';
        }

        // 优先选择历史记录中最近的标签
        for (let i = state.history.length - 1; i >= 0; i--) {
          const historyPath = state.history[i];
          const foundTab = remainingTabs.find(tab => tab.path === historyPath);
          if (foundTab && foundTab.key !== removedKey) {
            return foundTab.key;
          }
        }

        // 如果历史记录中没有合适的，选择相邻的标签
        if (removedIndex > 0 && removedIndex < state.tabs.length) {
          const nextTab = remainingTabs[removedIndex - 1] || remainingTabs[0];
          return nextTab.key;
        }

        return remainingTabs[0].key;
      },

      updateTabHistory: (path: string) => {
        set((state) => ({
          ...state,
          history: state.history.filter(h => h !== path).concat(path),
        }));
      },
    }),
    {
      name: 'tabs-storage',
      partialize: (state) => ({
        tabs: state.tabs,
        activeTab: state.activeTab,
        history: state.history,
      }),
    }
  )
);