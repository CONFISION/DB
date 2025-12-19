import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const [member, setMember] = useState(null);
  const [upcomingBookings, setUpcomingBookings] = useState([]);
  const [courses, setCourses] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('');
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
    if (user && user.member_id) {
      // 获取会员信息
      const fetchMember = async () => {
        try {
          const response = await axios.get(`/api/members/${user.member_id}`);
          setMember(response.data);
        } catch (error) {
          console.error('获取会员信息失败:', error);
        }
      };

      // 获取教练信息
      const fetchTrainers = async () => {
        try {
          const response = await axios.get('/api/trainers');
          setTrainers(response.data);
        } catch (error) {
          console.error('获取教练信息失败:', error);
        }
      };

      // 获取即将开始的预约（7天内）
      const fetchUpcomingBookings = async () => {
        try {
          const response = await axios.get('/api/bookings');
          const now = new Date();
          const sevenDaysFromNow = new Date();
          sevenDaysFromNow.setDate(now.getDate() + 7);
          
          // 过滤出属于当前用户的预约，并且在7天内的预约
          const userBookings = response.data.filter(booking => {
            const bookingDate = new Date(booking.booking_date);
            return booking.member_id === user.member_id && 
                   bookingDate > now && 
                   bookingDate <= sevenDaysFromNow && 
                   booking.status === 'booked';
          }).sort((a, b) => new Date(a.booking_date) - new Date(b.booking_date));
          
          setUpcomingBookings(userBookings);
        } catch (error) {
          console.error('获取预约信息失败:', error);
        }
      };

      // 获取所有可预约的课程
      const fetchCourses = async () => {
        try {
          const response = await axios.get('/api/courses');
          const availableCourses = response.data.filter(course => course.status === '可约');
          setCourses(availableCourses);
        } catch (error) {
          console.error('获取课程信息失败:', error);
        }
      };

      fetchMember();
      fetchTrainers();
      fetchUpcomingBookings();
      fetchCourses();
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleBooking = async () => {
    if (!selectedCourse) {
      alert('请选择要预约的课程');
      return;
    }

    try {
      const bookingData = {
        member_id: user.member_id,
        course_id: parseInt(selectedCourse),
        status: 'booked'
      };

      await axios.post('/api/bookings', bookingData);
      alert('课程预约成功！');
      setSelectedCourse('');
      // 刷新预约列表
      const response = await axios.get('/api/bookings');
      const now = new Date();
      const sevenDaysFromNow = new Date();
      sevenDaysFromNow.setDate(now.getDate() + 7);
      
      const filteredBookings = response.data.filter(booking => {
        const bookingDate = new Date(booking.booking_date);
        return booking.member_id === user.member_id && 
               bookingDate > now && 
               bookingDate <= sevenDaysFromNow && 
               booking.status === 'booked';
      }).sort((a, b) => new Date(a.booking_date) - new Date(b.booking_date));
      
      setUpcomingBookings(filteredBookings);
    } catch (error) {
      console.error('预约失败:', error);
      alert('预约失败，请重试');
    }
  };

  if (!user) {
    return <div>加载中...</div>;
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>用户仪表板</h2>
        <div className="d-flex align-items-center gap-3">
          <span>欢迎, {user.username}</span>
          <button className="btn btn-outline-secondary" onClick={handleLogout}>退出登录</button>
        </div>
      </div>

      {/* 会员信息 */}
      {member && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>会员信息</h5>
            <div className="row">
              <div className="col-md-6">
                <p><strong>姓名:</strong> {member.name}</p>
                <p><strong>手机号:</strong> {member.phone}</p>
                <p><strong>会员类型:</strong> {member.membership_type}</p>
              </div>
              <div className="col-md-6">
                <p><strong>开始日期:</strong> {member.start_date}</p>
                <p><strong>到期日期:</strong> {member.expiry_date}</p>
                <p><strong>剩余次数:</strong> {member.remaining_sessions}</p>
                <p><strong>状态:</strong> {member.status}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 即将开始的预约 */}
      <div className="card mb-4">
        <div className="card-body">
          <h5>即将开始的预约</h5>
          {upcomingBookings.length > 0 ? (
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>课程名称</th>
                  <th>教练</th>
                  <th>预约时间</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                {upcomingBookings.map(booking => {
                  // 从 courses 数组中查找对应的课程和教练信息
                  const course = courses.find(c => c.id === booking.course_id);
                  const trainer = trainers.find(t => course && t.id === course.trainer_id);
                  return (
                    <tr key={booking.id}>
                      <td>{course?.name || '课程信息'}</td>
                      <td>{trainer?.name || '教练信息'}</td>
                      <td>{new Date(booking.booking_date).toLocaleString()}</td>
                      <td>{booking.status === 'booked' ? '已预约' : booking.status}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p>暂无即将开始的预约</p>
          )}
        </div>
      </div>

      {/* 课程预约 */}
      <div className="card">
        <div className="card-body">
          <h5>预约新课程</h5>
          <div className="row align-items-end">
            <div className="col-md-8">
              <div className="mb-3">
                <label className="form-label">选择课程</label>
                <select
                  className="form-control"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                >
                  <option value="">请选择课程</option>
                  {courses.map(course => {
                    // 查找对应的教练
                    const trainer = trainers.find(t => t.id === course.trainer_id);
                    return (
                      <option key={course.id} value={course.id}>
                        {course.name} - {trainer?.name || '教练'} ({new Date(course.schedule).toLocaleString()})
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
            <div className="col-md-4">
              <button className="btn btn-primary w-100" onClick={handleBooking}>预约课程</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;