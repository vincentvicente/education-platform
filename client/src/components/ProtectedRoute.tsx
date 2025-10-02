import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth';

interface ProtectedRouteProps {
  children: ReactNode;
  redirectPath?: string;
}

/**
 * 受保护的路由组件
 * 只有已登录用户才能访问，未登录用户将被重定向到登录页面
 */
const ProtectedRoute = ({ children, redirectPath = '/login' }: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading } = useAuth();

  // 如果正在加载用户信息，可以显示一个加载指示器
  if (isLoading) {
    return <div className="h-screen flex items-center justify-center">加载中...</div>;
  }

  // 如果用户未登录，重定向到登录页面
  if (!isAuthenticated) {
    return <Navigate to={redirectPath} replace />;
  }

  // 用户已登录，显示子组件
  return <>{children}</>;
};

export default ProtectedRoute;
