import React from 'react';
import { Card, Table, Button, Space, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { PageHeader } from '../components';

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  status: 'active' | 'inactive';
  createTime: string;
}

const Roles: React.FC = () => {
  // 模拟角色数据
  const roles: Role[] = [
    {
      id: '1',
      name: '超级管理员',
      description: '拥有系统所有权限',
      permissions: ['read', 'write', 'delete', 'admin'],
      status: 'active',
      createTime: '2024-01-01 10:00:00',
    },
    {
      id: '2',
      name: '普通管理员',
      description: '拥有基本管理权限',
      permissions: ['read', 'write'],
      status: 'active',
      createTime: '2024-01-02 10:00:00',
    },
    {
      id: '3',
      name: '只读用户',
      description: '只能查看信息',
      permissions: ['read'],
      status: 'active',
      createTime: '2024-01-03 10:00:00',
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
      title: '角色名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      responsive: ['md'],
    },
    {
      title: '权限',
      dataIndex: 'permissions',
      key: 'permissions',
      render: (permissions: string[]) => (
        <Space wrap>
          {permissions.map((permission) => (
            <Tag key={permission} color="blue">
              {permission}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? '启用' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      responsive: ['lg'],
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

  return (
    <div>
      <PageHeader 
        title="角色管理" 
        extra={
          <Button type="primary" icon={<PlusOutlined />}>
            添加角色
          </Button>
        }
      />
      
      <Card>
        <Table
          columns={columns}
          dataSource={roles}
          rowKey="id"
          scroll={{ x: 800 }}
          pagination={{
            total: roles.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
          }}
        />
      </Card>
    </div>
  );
};

export default Roles;