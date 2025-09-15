import React from 'react';
import { Card, Table, Button, Space, Tag, Tree } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { PageHeader } from '../components';

interface Permission {
  id: string;
  name: string;
  code: string;
  type: 'menu' | 'button' | 'api';
  description: string;
  parentId?: string;
}

const Permissions: React.FC = () => {
  // 模拟权限数据
  const permissions: Permission[] = [
    {
      id: '1',
      name: '系统管理',
      code: 'system',
      type: 'menu',
      description: '系统管理模块',
    },
    {
      id: '2',
      name: '用户管理',
      code: 'system:user',
      type: 'menu',
      description: '用户管理页面',
      parentId: '1',
    },
    {
      id: '3',
      name: '新增用户',
      code: 'system:user:add',
      type: 'button',
      description: '新增用户按钮',
      parentId: '2',
    },
    {
      id: '4',
      name: '编辑用户',
      code: 'system:user:edit',
      type: 'button',
      description: '编辑用户按钮',
      parentId: '2',
    },
    {
      id: '5',
      name: '删除用户',
      code: 'system:user:delete',
      type: 'button',
      description: '删除用户按钮',
      parentId: '2',
    },
  ];

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '权限名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '权限代码',
      dataIndex: 'code',
      key: 'code',
      render: (code: string) => (
        <code className="bg-gray-100 px-2 py-1 rounded text-sm">{code}</code>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const colors = {
          menu: 'blue',
          button: 'green',
          api: 'orange',
        };
        const labels = {
          menu: '菜单',
          button: '按钮',
          api: '接口',
        };
        return (
          <Tag color={colors[type as keyof typeof colors]}>
            {labels[type as keyof typeof labels]}
          </Tag>
        );
      },
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      responsive: ['md'],
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space size="small">
          <Button type="link" size="small" icon={<EditOutlined />}>
            编辑
          </Button>
          <Button type="link" size="small" danger icon={<DeleteOutlined />}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  // 构建权限树数据
  const buildTreeData = (permissions: Permission[]) => {
    const map: Record<string, any> = {};
    const roots: any[] = [];

    permissions.forEach((permission) => {
      map[permission.id] = {
        key: permission.id,
        title: permission.name,
        children: [],
        ...permission,
      };
    });

    permissions.forEach((permission) => {
      if (permission.parentId && map[permission.parentId]) {
        map[permission.parentId].children.push(map[permission.id]);
      } else {
        roots.push(map[permission.id]);
      }
    });

    return roots;
  };

  const treeData = buildTreeData(permissions);

  return (
    <div>
      <PageHeader 
        title="权限管理" 
        extra={
          <Button type="primary" icon={<PlusOutlined />}>
            添加权限
          </Button>
        }
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="权限树" className="h-96">
          <Tree
            showLine
            defaultExpandAll
            treeData={treeData}
            titleRender={(node: any) => (
              <Space>
                <span>{node.title}</span>
                <Tag size="small" color={
                  node.type === 'menu' ? 'blue' : 
                  node.type === 'button' ? 'green' : 'orange'
                }>
                  {node.type === 'menu' ? '菜单' : 
                   node.type === 'button' ? '按钮' : '接口'}
                </Tag>
              </Space>
            )}
          />
        </Card>
        
        <Card title="权限列表" className="h-96">
          <Table
            columns={columns}
            dataSource={permissions}
            rowKey="id"
            size="small"
            scroll={{ y: 300 }}
            pagination={false}
          />
        </Card>
      </div>
    </div>
  );
};

export default Permissions;