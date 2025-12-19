import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MemberList from './MemberList';
import CourseList from './CourseList';
import BookingList from './BookingList';
import TrainerList from './TrainerList';
import Login from './Login';
import UserDashboard from './UserDashboard';
import AdminDashboard from './AdminDashboard';
import OwnerDashboard from './OwnerDashboard';
import ProtectedRoute from './ProtectedRoute';
import '../styles/App.css';

// 检查用户是否已登录的辅助组件
function AuthCheck() {
  const token = localStorage.getItem('token');

  // 如果用户未登录，则重定向到登录页面
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 如果用户已登录，则重定向到相应的仪表板
  const userString = localStorage.getItem('user');
  if (userString) {
    try {
      const user = JSON.parse(userString);
      if (user.role === '管理员') {
        return <Navigate to="/admin-dashboard" replace />;
      } else if (user.role === '所有者') {
        return <Navigate to="/owner-dashboard" replace />;
      } else {
        return <Navigate to="/user-dashboard" replace />;
      }
    } catch (e) {
      console.error('解析用户信息失败:', e);
      // 如果解析失败，清除本地存储并重定向到登录
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return <Navigate to="/login" replace />;
    }
  }

  return <Navigate to="/login" replace />;
}

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* 自动重定向路由 */}
        <Route path="/" element={<AuthCheck />} />
        {/* 受保护的路由 */}
        <Route path="/user-dashboard" element={
          <ProtectedRoute allowedRoles={['普通用户']}>
            <div className="container-fluid"><UserDashboard /></div>
          </ProtectedRoute>
        } />
        <Route path="/admin-dashboard" element={
          <ProtectedRoute allowedRoles={['管理员']}>
            <div className="container-fluid"><AdminDashboard /></div>
          </ProtectedRoute>
        } />
        <Route path="/owner-dashboard" element={
          <ProtectedRoute allowedRoles={['所有者']}>
            <div className="container-fluid"><OwnerDashboard /></div>
          </ProtectedRoute>
        } />
        {/* 只有管理员和所有者可以访问的路由 */}
        <Route path="/members" element={
          <ProtectedRoute allowedRoles={['管理员', '所有者']}>
            <div className="container-fluid"><MemberList /></div>
          </ProtectedRoute>
        } />
        <Route path="/courses" element={
          <ProtectedRoute allowedRoles={['管理员', '所有者']}>
            <div className="container-fluid"><CourseList /></div>
          </ProtectedRoute>
        } />
        <Route path="/bookings" element={
          <ProtectedRoute allowedRoles={['管理员', '所有者']}>
            <div className="container-fluid"><BookingList /></div>
          </ProtectedRoute>
        } />
        <Route path="/trainers" element={
          <ProtectedRoute allowedRoles={['管理员', '所有者']}>
            <div className="container-fluid"><TrainerList /></div>
          </ProtectedRoute>
        } />
        {/* 未认证用户自动重定向到登录 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

export default App;