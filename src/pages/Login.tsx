import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Checkbox } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores';
import type { LoginForm } from '../types';

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuthStore();
  
  // 获取重定向路径
  const from = location.state?.from?.pathname || '/dashboard';

  const onFinish = async (values: LoginForm) => {
    setLoading(true);
    
    try {
      // 模拟 API 登录
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 简单的登录验证逻辑
      if (values.username === 'admin' && values.password === 'admin123') {
        const user = {
          id: '1',
          username: 'admin',
          email: 'admin@example.com',
          role: 'admin',
          permissions: ['read', 'write', 'delete'],
        };
        
        const token = 'mock-jwt-token-' + Date.now();
        
        login(user, token);
        message.success('登录成功！');
        navigate(from, { replace: true });
      } else if (values.username === 'user' && values.password === 'user123') {
        const user = {
          id: '2',
          username: 'user',
          email: 'user@example.com',
          role: 'user',
          permissions: ['read'],
        };
        
        const token = 'mock-jwt-token-' + Date.now();
        
        login(user, token);
        message.success('登录成功！');
        navigate(from, { replace: true });
      } else {
        message.error('用户名或密码错误！');
      }
    } catch (error) {
      message.error('登录失败，请重试！');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            React Admin
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            请登录您的账户
          </p>
        </div>
        
        <Card className="shadow-lg">
          <Form
            name="login"
            size="large"
            onFinish={onFinish}
            autoComplete="off"
            initialValues={{
              username: 'admin',
              password: 'admin123',
              remember: true,
            }}
          >
            <Form.Item
              name="username"
              rules={[
                { required: true, message: '请输入用户名！' },
                { min: 3, message: '用户名至少3个字符！' },
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="用户名"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: '请输入密码！' },
                { min: 6, message: '密码至少6个字符！' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="密码"
              />
            </Form.Item>

            <Form.Item>
              <div className="flex justify-between items-center">
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>记住我</Checkbox>
                </Form.Item>
                <a href="#" className="text-blue-600 hover:text-blue-500">
                  忘记密码？
                </a>
              </div>
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                className="w-full"
                loading={loading}
              >
                登录
              </Button>
            </Form.Item>
          </Form>
          
          <div className="mt-4 text-center text-sm text-gray-600">
            <p>测试账户:</p>
            <p>管理员: admin / admin123</p>
            <p>普通用户: user / user123</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;