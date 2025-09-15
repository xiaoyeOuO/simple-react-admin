import React from 'react';
import { Spin } from 'antd';

interface LoadingProps {
  spinning?: boolean;
  tip?: string;
  size?: 'small' | 'default' | 'large';
  children?: React.ReactNode;
}

const Loading: React.FC<LoadingProps> = ({ 
  spinning = true, 
  tip = '加载中...', 
  size = 'default',
  children 
}) => {
  if (children) {
    return (
      <Spin spinning={spinning} tip={tip} size={size}>
        {children}
      </Spin>
    );
  }
  
  return (
    <div className="flex items-center justify-center min-h-48">
      <Spin size={size} tip={tip} />
    </div>
  );
};

export default Loading;