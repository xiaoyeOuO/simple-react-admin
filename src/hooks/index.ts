import { useState, useCallback } from 'react';
import { message } from 'antd';

// 导出标签页管理 Hook
export { useTabs } from './useTabs';

interface UseAsyncOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
  showMessage?: boolean;
}

/**
 * 处理异步操作的 Hook
 */
export const useAsync = <T = any>(options: UseAsyncOptions = {}) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  
  const { onSuccess, onError, showMessage = true } = options;
  
  const execute = useCallback(async (asyncFunction: () => Promise<T>) => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await asyncFunction();
      setData(result);
      
      if (onSuccess) {
        onSuccess(result);
      }
      
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      
      if (showMessage) {
        message.error(error.message);
      }
      
      if (onError) {
        onError(error);
      }
      
      throw error;
    } finally {
      setLoading(false);
    }
  }, [onSuccess, onError, showMessage]);
  
  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);
  
  return {
    loading,
    data,
    error,
    execute,
    reset,
  };
};

/**
 * 表格数据管理 Hook
 */
export const useTable = <T = any>(fetchData: (params: any) => Promise<{ list: T[]; total: number }>) => {
  const [dataSource, setDataSource] = useState<T[]>([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  
  const { loading, execute } = useAsync<{ list: T[]; total: number }>({
    onSuccess: (result) => {
      setDataSource(result.list);
      setPagination(prev => ({
        ...prev,
        total: result.total,
      }));
    },
  });
  
  const loadData = useCallback((params?: any) => {
    return execute(() => fetchData({
      current: pagination.current,
      pageSize: pagination.pageSize,
      ...params,
    }));
  }, [execute, fetchData, pagination.current, pagination.pageSize]);
  
  const handleTableChange = useCallback((paginationConfig: any) => {
    setPagination(prev => ({
      ...prev,
      current: paginationConfig.current,
      pageSize: paginationConfig.pageSize,
    }));
    
    loadData();
  }, [loadData]);
  
  const refresh = useCallback(() => {
    loadData();
  }, [loadData]);
  
  return {
    dataSource,
    pagination,
    loading,
    loadData,
    handleTableChange,
    refresh,
  };
};