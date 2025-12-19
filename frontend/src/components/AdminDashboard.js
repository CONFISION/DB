import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import MemberManagement from './MemberManagement';

const AdminDashboard = () => {
  const [user, setUser] = useState(null);
  const [members, setMembers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [courseData, setCourseData] = useState({
    name: '',
    trainer_id: '',
    schedule: '',
    max_capacity: 20
  });
  
  const [trainers, setTrainers] = useState([]);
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
          // 获取会员数据
          const membersRes = await axios.get('/api/members');
          setMembers(membersRes.data);

          // 获取教练数据
          const trainersRes = await axios.get('/api/trainers');
          setTrainers(trainersRes.data);

          // 获取课程数据
          const coursesRes = await axios.get('/api/courses');
          setCourses(coursesRes.data);

          // 获取预约数据
          const bookingsRes = await axios.get('/api/bookings');
          setBookings(bookingsRes.data);
          
          // 获取用户数据
          const usersRes = await axios.get('/api/users');
          setUsers(usersRes.data);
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

  const handleAddCourse = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/courses', courseData);
      alert('课程添加成功！');
      setShowAddCourse(false);
      setCourseData({ name: '', trainer_id: '', schedule: '', max_capacity: 20 });
      // 刷新数据
      const coursesRes = await axios.get('/api/courses');
      setCourses(coursesRes.data);
    } catch (error) {
      console.error('添加课程失败:', error);
      alert('添加课程失败');
    }
  };

  

  const handleUpdateBookingStatus = async (bookingId, newStatus) => {
    try {
      // 先获取预约信息以获取会员ID
      const bookingRes = await axios.get(`/api/bookings/${bookingId}`);
      const booking = bookingRes.data;
      
      await axios.put(`/api/bookings/${bookingId}`, { status: newStatus });
      
      // 如果状态更新为已签到，检查是否是次卡用户并减少次数
      if (newStatus === 'checked_in') {
        const memberRes = await axios.get(`/api/members/${booking.member_id}`);
        const member = memberRes.data;
        if (member.membership_type === '次卡' && member.remaining_sessions > 0) {
          await axios.put(`/api/members/${member.id}`, {
            ...member,
            remaining_sessions: member.remaining_sessions - 1
          });
        }
      }
      
      alert('预约状态更新成功！');
      // 刷新数据
      const bookingsRes = await axios.get('/api/bookings');
      setBookings(bookingsRes.data);
    } catch (error) {
      console.error('更新预约状态失败:', error);
      alert('更新预约状态失败');
    }
  };

  

  const handleDeleteUser = async (userId) => {
    if (window.confirm('确定要删除这个用户吗？删除后将无法恢复！')) {
      try {
        await axios.delete(`/api/users/${userId}`);
        alert('用户删除成功！');
        // 刷新数据
        const usersRes = await axios.get('/api/users');
        setUsers(usersRes.data);
      } catch (error) {
        console.error('删除用户失败:', error);
        alert('删除用户失败');
      }
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm('确定要删除这个课程吗？')) {
      try {
        await axios.delete(`/api/courses/${courseId}`);
        alert('课程删除成功！');
        // 刷新数据
        const coursesRes = await axios.get('/api/courses');
        setCourses(coursesRes.data);
      } catch (error) {
        console.error('删除课程失败:', error);
        alert('删除课程失败');
      }
    }
  };

  if (!user) {
    return <div>加载中...</div>;
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>管理员仪表板</h2>
        <div className="d-flex align-items-center gap-3">
          <span>欢迎, {user.username}</span>
          <button className="btn btn-outline-secondary" onClick={handleLogout}>退出登录</button>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="card text-center bg-primary text-white">
            <div className="card-body">
              <h5>{members.length}</h5>
              <p>会员总数</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-center bg-success text-white">
            <div className="card-body">
              <h5>{courses.length}</h5>
              <p>课程总数</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-center bg-info text-white">
            <div className="card-body">
              <h5>{bookings.length}</h5>
              <p>预约总数</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card text-center bg-warning text-dark">
            <div className="card-body">
              <h5>{trainers.length}</h5>
              <p>教练总数</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-6 mb-3">
          <button className="btn btn-primary w-100" onClick={() => setShowAddCourse(true)}>添加新课程</button>
        </div>
        
      </div>

      {showAddCourse && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>添加新课程</h5>
            <form onSubmit={handleAddCourse}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">课程名称</label>
                    <input
                      type="text"
                      className="form-control"
                      value={courseData.name}
                      onChange={(e) => setCourseData({...courseData, name: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">教练</label>
                    <select
                      className="form-control"
                      value={courseData.trainer_id}
                      onChange={(e) => setCourseData({...courseData, trainer_id: e.target.value})}
                      required
                    >
                      <option value="">请选择教练</option>
                      {trainers.map(trainer => (
                        <option key={trainer.id} value={trainer.id}>{trainer.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">课程时间</label>
                    <input
                      type="datetime-local"
                      className="form-control"
                      value={courseData.schedule}
                      onChange={(e) => setCourseData({...courseData, schedule: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">最大容量</label>
                    <input
                      type="number"
                      className="form-control"
                      value={courseData.max_capacity}
                      onChange={(e) => setCourseData({...courseData, max_capacity: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">添加课程</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddCourse(false)}>取消</button>
              </div>
            </form>
          </div>
        </div>
      )}

            

      {/* 预约管理入口 */}
      <div className="card mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <h5>预约管理</h5>
            <a href="/bookings" className="btn btn-primary">进入预约管理</a>
          </div>
          <p className="mt-3">在此处可以查看和管理所有预约记录，支持按会员姓名或课程名称检索，并可对预约进行签到操作。</p>
        </div>
      </div>

      {/* 课程管理 */}
      <div className="card mb-4">
        <div className="card-body">
          <h5>课程管理</h5>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>名称</th>
                <th>教练</th>
                <th>时间</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => {
                const trainer = trainers.find(t => t.id === course.trainer_id);
                return (
                  <tr key={course.id}>
                    <td>{course.id}</td>
                    <td>{course.name}</td>
                    <td>{trainer?.name || '教练信息'}</td>
                    <td>{new Date(course.schedule).toLocaleString()}</td>
                    <td>{course.status}</td>
                    <td>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDeleteCourse(course.id)}>删除</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <MemberManagement />
    </div>
  );
};

export default AdminDashboard;