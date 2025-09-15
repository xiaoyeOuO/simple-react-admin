import React from 'react';
import { Card, Row, Col, Statistic, Table, List, Avatar } from 'antd';
import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarCircleOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import { PageHeader } from '../components';

const Dashboard: React.FC = () => {
  // 模拟数据
  const stats = [
    {
      title: '总用户',
      value: 1234,
      prefix: <UserOutlined />,
      suffix: '人',
      valueStyle: { color: '#3f8600' },
    },
    {
      title: '订单数',
      value: 567,
      prefix: <ShoppingCartOutlined />,
      suffix: '个',
      valueStyle: { color: '#1677ff' },
    },
    {
      title: '销售额',
      value: 89012,
      prefix: <DollarCircleOutlined />,
      suffix: '元',
      valueStyle: { color: '#cf1322' },
    },
    {
      title: '增长率',
      value: 8.5,
      prefix: <RiseOutlined />,
      suffix: '%',
      precision: 1,
      valueStyle: { color: '#722ed1' },
    },
  ];

  const recentActivities = [
    { title: '用户 张三 注册了账号', time: '2 分钟前' },
    { title: '订单 #12345 已完成', time: '5 分钟前' },
    { title: '新产品已上架', time: '10 分钟前' },
    { title: '系统进行了安全更新', time: '1 小时前' },
  ];

  const tableColumns = [
    {
      title: '产品名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '销量',
      dataIndex: 'sales',
      key: 'sales',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <span className={`px-2 py-1 rounded text-xs ${
          status === '热销' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {status}
        </span>
      ),
    },
  ];

  const tableData = [
    { key: '1', name: '产品 A', sales: 120, status: '热销' },
    { key: '2', name: '产品 B', sales: 98, status: '正常' },
    { key: '3', name: '产品 C', sales: 86, status: '正常' },
    { key: '4', name: '产品 D', sales: 75, status: '正常' },
  ];

  return (
    <div>
      <PageHeader title="仪表板" />
      
      <div className="space-y-6">
        {/* 统计卡片 */}
        <Row gutter={[16, 16]}>
          {stats.map((stat, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <Card>
                <Statistic {...stat} />
              </Card>
            </Col>
          ))}
        </Row>

        {/* 内容区域 */}
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={16}>
            <Card title="热销产品" className="h-96">
              <Table
                columns={tableColumns}
                dataSource={tableData}
                pagination={false}
                size="small"
                scroll={{ x: 400 }}
              />
            </Card>
          </Col>
          
          <Col xs={24} lg={8}>
            <Card title="最近活动" className="h-96">
              <List
                dataSource={recentActivities}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar icon={<UserOutlined />} size="small" />}
                      title={<span className="text-sm">{item.title}</span>}
                      description={<span className="text-xs text-gray-500">{item.time}</span>}
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Dashboard;