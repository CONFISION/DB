import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import MemberManagement from './MemberManagement';

const OwnerDashboard = () => {
  const [user, setUser] = useState(null);
  const [trainers, setTrainers] = useState([]);
  const [memberCount, setMemberCount] = useState(0);
  const [sessionMemberCount, setSessionMemberCount] = useState(0);
  const [showAddTrainer, setShowAddTrainer] = useState(false);
  const [trainerData, setTrainerData] = useState({
    name: '',
    specialty: '',
    phone: '',
    hire_date: '',
    hourly_rate: '',
    status: '在职'
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // 获取当前用户信息
    const fetchUser = async () => {
      try {
        const response = await axios.get('/api/users/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setUser(response.data);
      } catch (error) {
        console.error('获取用户信息失败:', error);
        localStorage.removeItem('token');
        navigate('/login');
      }
    };

    fetchUser();
  }, [navigate]);

  useEffect(() => {
    if (user) {
      // 获取所有数据
      const fetchData = async () => {
        try {
          // 获取教练数据
          const trainersRes = await axios.get('/api/trainers');
          setTrainers(trainersRes.data);
          
          // 获取会员统计数据
          const membersRes = await axios.get('/api/members');
          setMemberCount(membersRes.data.length);
          setSessionMemberCount(membersRes.data.filter(m => m.membership_type === '次卡').length);
        } catch (error) {
          console.error('获取数据失败:', error);
        }
      };

      fetchData();
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleAddTrainer = async (e) => {
    e.preventDefault();
    try {
      // 确保提供所有必需的数据
      const trainerDataToSend = {
        ...trainerData,
        hourly_rate: trainerData.hourly_rate ? parseFloat(trainerData.hourly_rate) : 0, // 确保 hourly_rate 为数字
        status: trainerData.status || '在职' // 确保状态字段存在
      };
      
      const result = await axios.post('/api/trainers', trainerDataToSend);
      alert('教练添加成功！');

      // 创建对应的用户账户
      try {
        await axios.post('/api/users', {
          username: trainerData.phone, // 使用手机号作为用户名
          password: '123456', // 默认密码
          role: '普通用户' // 教练默认为普通用户角色，可根据需要调整
        });
      } catch (err) {
        console.error('创建用户账户失败:', err);
      }

      setShowAddTrainer(false);
      setTrainerData({ name: '', specialty: '', phone: '', hire_date: '', hourly_rate: '', status: '在职' });

      // 刷新数据
      const trainersRes = await axios.get('/api/trainers');
      setTrainers(trainersRes.data);
    } catch (error) {
      console.error('添加教练失败:', error);
      alert('添加教练失败：' + (error.response?.data?.error || error.message));
    }
  };

  

  

  const handleUpdateTrainer = async (trainer) => {
    const newHourlyRate = prompt('请输入新的时薪:', trainer.hourly_rate);
    if (newHourlyRate !== null) {
      try {
        await axios.put(`/api/trainers/${trainer.id}`, { hourly_rate: parseFloat(newHourlyRate) });
        alert('教练薪资更新成功！');
        // 刷新数据
        const trainersRes = await axios.get('/api/trainers');
        setTrainers(trainersRes.data);
      } catch (error) {
        console.error('更新教练薪资失败:', error);
        alert('更新教练薪资失败');
      }
    }
  };

  const handleDeleteTrainer = async (trainerId) => {
    if (window.confirm('确定要删除这个教练吗？')) {
      try {
        await axios.delete(`/api/trainers/${trainerId}`);
        alert('教练删除成功！');
        // 刷新数据
        const trainersRes = await axios.get('/api/trainers');
        setTrainers(trainersRes.data);
      } catch (error) {
        console.error('删除教练失败:', error);
        alert('删除教练失败');
      }
    }
  };

  

  const handleTrainerInputChange = (e) => {
    setTrainerData({
      ...trainerData,
      [e.target.name]: e.target.value
    });
  };

  

  

  if (!user) {
    return <div>加载中...</div>;
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>所有者仪表板</h2>
        <div className="d-flex align-items-center gap-3">
          <span>欢迎, {user.username}</span>
          <button className="btn btn-outline-secondary" onClick={handleLogout}>退出登录</button>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="card text-center bg-primary text-white">
            <div className="card-body">
              <h5>{trainers.length}</h5>
              <p>教练总数</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-center bg-info text-white">
            <div className="card-body">
              <h5>{memberCount}</h5>
              <p>会员总数</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-center bg-success text-white">
            <div className="card-body">
              <h5>{sessionMemberCount}</h5>
              <p>次卡会员</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-center bg-warning text-dark">
            <div className="card-body">
              <h5>0</h5>
              <p>本月收入</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-6 mb-3">
          <button className="btn btn-primary w-100" onClick={() => setShowAddTrainer(true)}>添加新教练</button>
        </div>
      </div>

      

            {showAddTrainer && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>添加新教练</h5>
            <form onSubmit={handleAddTrainer}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">姓名</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={trainerData.name}
                      onChange={handleTrainerInputChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">手机号</label>
                    <input
                      type="text"
                      className="form-control"
                      name="phone"
                      value={trainerData.phone}
                      onChange={handleTrainerInputChange}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">专长</label>
                    <input
                      type="text"
                      className="form-control"
                      name="specialty"
                      value={trainerData.specialty}
                      onChange={handleTrainerInputChange}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">入职日期</label>
                    <input
                      type="date"
                      className="form-control"
                      name="hire_date"
                      value={trainerData.hire_date}
                      onChange={handleTrainerInputChange}
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">时薪</label>
                    <input
                      type="number"
                      step="0.01"
                      className="form-control"
                      name="hourly_rate"
                      value={trainerData.hourly_rate}
                      onChange={handleTrainerInputChange}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">状态</label>
                    <select
                      className="form-control"
                      name="status"
                      value={trainerData.status}
                      onChange={handleTrainerInputChange}
                    >
                      <option value="在职">在职</option>
                      <option value="离职">离职</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">添加教练</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddTrainer(false)}>取消</button>
              </div>
            </form>
          </div>
        </div>
      )}

      

      

      {/* 教练管理 */}
      <div className="card mb-4">
        <div className="card-body">
          <h5>教练管理</h5>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>姓名</th>
                <th>专长</th>
                <th>手机号</th>
                <th>入职日期</th>
                <th>时薪</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {trainers.map(trainer => (
                <tr key={trainer.id}>
                  <td>{trainer.id}</td>
                  <td>{trainer.name}</td>
                  <td>{trainer.specialty || '-'}</td>
                  <td>{trainer.phone}</td>
                  <td>{trainer.hire_date || '-'}</td>
                  <td>{trainer.hourly_rate ? `¥${trainer.hourly_rate}` : '-'}</td>
                  <td>{trainer.status}</td>
                  <td>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => handleUpdateTrainer(trainer)}>更新薪资</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDeleteTrainer(trainer.id)}>删除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <MemberManagement />
    </div>
  );
};

export default OwnerDashboard;