import React from 'react';
import { Card, Form, Input, Button, Switch, Select, Divider, message, Row, Col } from 'antd';
import { PageHeader } from '../components';

const Settings: React.FC = () => {
  const [form] = Form.useForm();

  const handleSave = (values: any) => {
    console.log('Settings saved:', values);
    message.success('设置保存成功');
  };

  return (
    <div>
      <PageHeader title="系统设置" />
      
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="基本设置">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSave}
              initialValues={{
                siteName: 'React Admin',
                siteDescription: '基于 React 的后台管理系统',
                language: 'zh-CN',
                timezone: 'Asia/Shanghai',
                enableNotifications: true,
                enableDarkMode: false,
              }}
            >
              <Form.Item
                name="siteName"
                label="网站名称"
                rules={[{ required: true, message: '请输入网站名称' }]}
              >
                <Input placeholder="请输入网站名称" />
              </Form.Item>

              <Form.Item
                name="siteDescription"
                label="网站描述"
              >
                <Input.TextArea placeholder="请输入网站描述" rows={3} />
              </Form.Item>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="language"
                    label="系统语言"
                  >
                    <Select>
                      <Select.Option value="zh-CN">简体中文</Select.Option>
                      <Select.Option value="en-US">English</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="timezone"
                    label="时区"
                  >
                    <Select>
                      <Select.Option value="Asia/Shanghai">Asia/Shanghai</Select.Option>
                      <Select.Option value="America/New_York">America/New_York</Select.Option>
                      <Select.Option value="Europe/London">Europe/London</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Divider />

              <Form.Item
                name="enableNotifications"
                label="启用通知"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>

              <Form.Item
                name="enableDarkMode"
                label="深色模式"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" size="large">
                  保存设置
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
        
        <Col xs={24} lg={8}>
          <Card title="系统信息" className="mb-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">版本号：</span>
                <span>v1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">React 版本：</span>
                <span>18.x</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Antd 版本：</span>
                <span>5.x</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">构建时间：</span>
                <span>2024-01-01</span>
              </div>
            </div>
          </Card>
          
          <Card title="帮助信息">
            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium mb-1">文档地址</h4>
                <a href="#" className="text-blue-600 text-sm">
                  https://docs.example.com
                </a>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-1">技术支持</h4>
                <p className="text-sm text-gray-600">
                  support@example.com
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-1">问题反馈</h4>
                <a href="#" className="text-blue-600 text-sm">
                  提交问题
                </a>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Settings;