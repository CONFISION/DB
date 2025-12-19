import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/users/login', {
        username,
        password
      });

      // 保存token到localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      // 根据用户角色重定向
      const userRole = response.data.user.role;
      switch(userRole) {
        case '普通用户':
          navigate('/user-dashboard');
          break;
        case '管理员':
          navigate('/admin-dashboard');
          break;
        case '所有者':
          navigate('/owner-dashboard');
          break;
        default:
          navigate('/');
      }
    } catch (err) {
      setError('用户名或密码错误');
      console.error('登录失败:', err);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <div className="card">
        <div className="card-body">
          <h3 className="card-title text-center">登录</h3>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">用户名</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">密码</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">登录</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;