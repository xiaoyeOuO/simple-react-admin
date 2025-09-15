import React from 'react';
import { Card, Form, Input, Button, Avatar, Upload, message, Divider, Row, Col } from 'antd';
import { UserOutlined, UploadOutlined } from '@ant-design/icons';
import { PageHeader } from '../components';
import { useAuthStore } from '../stores';

const Profile: React.FC = () => {
  const [form] = Form.useForm();
  const { user, updateUser } = useAuthStore();

  const handleSave = (values: any) => {
    updateUser(values);
    message.success('个人信息更新成功！');
  };

  const handleUpload = (info: any) => {
    if (info.file.status === 'done') {
      message.success('头像上传成功');
    } else if (info.file.status === 'error') {
      message.error('头像上传失败');
    }
  };

  return (
    <div>
      <PageHeader title="个人资料" />
      
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={8}>
          <Card title="头像设置" className="text-center">
            <div className="mb-4">
              <Avatar size={120} icon={<UserOutlined />} />
            </div>
            <Upload
              showUploadList={false}
              onChange={handleUpload}
              beforeUpload={() => false} // 禁止自动上传
            >
              <Button icon={<UploadOutlined />}>
                更换头像
              </Button>
            </Upload>
            <p className="text-gray-500 text-sm mt-2">
              支持 JPG、PNG 格式，文件大小不超过 2MB
            </p>
          </Card>
        </Col>
        
        <Col xs={24} lg={16}>
          <Card title="基本信息">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSave}
              initialValues={{
                username: user?.username,
                email: user?.email,
                phone: '138****8888',
                realName: '管理员',
                department: '技术部',
                position: '系统管理员',
              }}
            >
              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="username"
                    label="用户名"
                    rules={[{ required: true, message: '请输入用户名' }]}
                  >
                    <Input placeholder="请输入用户名" disabled />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="realName"
                    label="真实姓名"
                    rules={[{ required: true, message: '请输入真实姓名' }]}
                  >
                    <Input placeholder="请输入真实姓名" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="email"
                    label="邮箱"
                    rules={[
                      { required: true, message: '请输入邮箱' },
                      { type: 'email', message: '请输入有效的邮箱地址' },
                    ]}
                  >
                    <Input placeholder="请输入邮箱" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="phone"
                    label="手机号码"
                    rules={[{ required: true, message: '请输入手机号码' }]}
                  >
                    <Input placeholder="请输入手机号码" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="department"
                    label="部门"
                  >
                    <Input placeholder="请输入部门" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="position"
                    label="职位"
                  >
                    <Input placeholder="请输入职位" />
                  </Form.Item>
                </Col>
              </Row>

              <Divider />

              <Form.Item>
                <Button type="primary" htmlType="submit" size="large">
                  保存修改
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Profile;