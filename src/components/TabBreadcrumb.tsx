import React, { useState } from 'react';
import { Tabs, Dropdown, Button } from 'antd';
import { CloseOutlined, MoreOutlined, ReloadOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { useTabs } from '../hooks/useTabs';
import './TabBreadcrumb.css';

const TabBreadcrumb: React.FC = () => {
  const {
    tabs,
    activeTab,
    switchTab,
    closeTab,
    closeAllTabs,
    closeOthers,
    closeToRight,
    closeToLeft,
  } = useTabs();

  const [contextMenuTab, setContextMenuTab] = useState<string | null>(null);

  // 生成右键菜单项
  const getContextMenuItems = (tabKey: string): MenuProps['items'] => {
    const currentIndex = tabs.findIndex(tab => tab.key === tabKey);
    const currentTab = tabs.find(tab => tab.key === tabKey);
    const hasLeft = currentIndex > 1; // 除了首页外的左侧标签
    const hasRight = currentIndex < tabs.length - 1; // 右侧标签
    const hasOthers = tabs.filter(tab => tab.key !== tabKey && tab.closable).length > 0;

    return [
      {
        key: 'refresh',
        label: '刷新页面',
        icon: <ReloadOutlined />,
        onClick: () => {
          window.location.reload();
        },
      },
      {
        type: 'divider',
      },
      {
        key: 'closeCurrent',
        label: '关闭当前',
        icon: <CloseOutlined />,
        disabled: !currentTab?.closable,
        onClick: () => {
          if (currentTab?.closable) {
            closeTab(tabKey);
          }
        },
      },
      {
        key: 'closeOthers',
        label: '关闭其他',
        disabled: !hasOthers,
        onClick: () => {
          closeOthers(tabKey);
        },
      },
      {
        key: 'closeToLeft',
        label: '关闭左侧',
        disabled: !hasLeft,
        onClick: () => {
          closeToLeft(tabKey);
        },
      },
      {
        key: 'closeToRight',
        label: '关闭右侧',
        disabled: !hasRight,
        onClick: () => {
          closeToRight(tabKey);
        },
      },
      {
        type: 'divider',
      },
      {
        key: 'closeAll',
        label: '关闭所有',
        disabled: tabs.filter(tab => tab.closable).length === 0,
        onClick: () => {
          closeAllTabs();
        },
      },
    ];
  };

  // 处理标签页切换
  const handleTabChange = (key: string) => {
    switchTab(key);
  };

  // 处理标签页关闭
  const handleTabClose = (e: React.MouseEvent, key: string) => {
    e.preventDefault();
    e.stopPropagation();
    closeTab(key);
  };

  // 处理右键菜单
  const handleContextMenu = (e: React.MouseEvent, tabKey: string) => {
    e.preventDefault();
    setContextMenuTab(tabKey);
  };

  // 自定义标签页渲染
  const renderTabBar: React.ComponentProps<typeof Tabs>['renderTabBar'] = (props, DefaultTabBar) => (
    <DefaultTabBar {...props}>
      {(node) => (
        <Dropdown
          menu={{ items: getContextMenuItems(node.key as string) }}
          trigger={['contextMenu']}
          key={node.key}
        >
          <div
            onContextMenu={(e) => handleContextMenu(e, node.key as string)}
            className="tab-item"
          >
            {node}
          </div>
        </Dropdown>
      )}
    </DefaultTabBar>
  );

  // 转换为 Ant Design Tabs 需要的格式
  const tabItems = tabs.map(tab => ({
    key: tab.key,
    label: (
      <div className="flex items-center gap-1">
        <span>{tab.title}</span>
        {tab.closable && (
          <Button
            type="text"
            size="small"
            icon={<CloseOutlined />}
            className="close-btn"
            onClick={(e) => handleTabClose(e, tab.key)}
          />
        )}
      </div>
    ),
    closable: false, // 使用自定义关闭按钮
  }));

  // 全局操作菜单
  const globalMenuItems: MenuProps['items'] = [
    {
      key: 'refreshAll',
      label: '刷新当前页面',
      icon: <ReloadOutlined />,
      onClick: () => {
        window.location.reload();
      },
    },
    {
      type: 'divider',
    },
    {
      key: 'closeAllTabs',
      label: '关闭所有标签',
      disabled: tabs.filter(tab => tab.closable).length === 0,
      onClick: () => {
        closeAllTabs();
      },
    },
  ];

  return (
    <div className="tab-breadcrumb">
      <div className="flex items-center justify-between">
        <Tabs
          type="editable-card"
          hideAdd
          activeKey={activeTab}
          onChange={handleTabChange}
          items={tabItems}
          className="page-tabs"
          renderTabBar={renderTabBar}
        />
        
        <Dropdown menu={{ items: globalMenuItems }} placement="bottomRight">
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      </div>
    </div>
  );
};

export default TabBreadcrumb;