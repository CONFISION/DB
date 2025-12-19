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
        const response = await axios.get('http://localhost:3020/api/users/me', {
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
      // 如果用户没有关联的member_id，显示提示信息
      if (!user.member_id) {
        console.log('当前用户没有关联的会员信息，无法显示预约');
        setUpcomingBookings([]);
        return;
      }
      
      // 并行获取所有需要的数据
      const fetchData = async () => {
        try {
          // 并行获取会员、教练、课程和预约信息
          const [memberRes, trainersRes, coursesRes, bookingsRes] = await Promise.all([
            axios.get(`http://localhost:3020/api/members/${user.member_id}`),
            axios.get('http://localhost:3020/api/trainers'),
            axios.get('http://localhost:3020/api/courses'),
            axios.get('http://localhost:3020/api/bookings')
          ]);

          setMember(memberRes.data);
          setTrainers(trainersRes.data);
          
          const availableCourses = coursesRes.data.filter(course => course.status === '可约');
          setCourses(availableCourses);

          // 获取近7天的全部预约记录（包括过去和未来7天内的所有预约）
          const now = new Date();
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(now.getDate() - 7);
          sevenDaysAgo.setHours(0, 0, 0, 0); // 设置为当天的开始
          
          const sevenDaysFromNow = new Date();
          sevenDaysFromNow.setDate(now.getDate() + 7);
          sevenDaysFromNow.setHours(23, 59, 59, 999); // 设置为当天的最后一刻
          
          // 过滤出属于当前用户的预约，并且在前后7天内的预约，包括所有状态
          const userBookings = bookingsRes.data.filter(booking => {
            const bookingDate = new Date(booking.booking_date);
            return booking.member_id === user.member_id && 
                   bookingDate >= sevenDaysAgo && 
                   bookingDate <= sevenDaysFromNow;
          }).sort((a, b) => new Date(a.booking_date) - new Date(b.booking_date));
          
          setUpcomingBookings(userBookings);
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

  const handleBooking = async () => {
    if (!selectedCourse) {
      alert('请选择要预约的课程');
      return;
    }

    try {
      // 首先检查用户是否已经预约了该课程
      const bookingsResponse = await axios.get('http://localhost:3020/api/bookings');
      const existingBooking = bookingsResponse.data.find(booking => 
        booking.member_id === user.member_id && 
        booking.course_id === parseInt(selectedCourse)
      );

      if (existingBooking) {
        // 检查现有预约的状态
        if (existingBooking.status === 'booked') {
          alert('您已经预约了该课程，不能重复预约');
          return;
        } else if (existingBooking.status === 'checked_in') {
          alert('您已经签到过该课程，不能重复预约');
          return;
        } else if (existingBooking.status === 'no_show') {
          // 对于未到场的课程，我们检查是否已过期
          const courseSchedule = new Date(existingBooking.booking_date);
          const now = new Date();
          if (courseSchedule <= now) {
            // 课程已结束，允许重新预约
          } else {
            // 课程还未开始，但用户未到场，不允许重新预约
            alert('您之前未参加该课程，不能重新预约');
            return;
          }
        } else if (existingBooking.status === 'cancelled') {
          // 如果是已取消的预约，允许重新预约
          // 不需要做任何操作，继续执行预约
        }
      }

      const bookingData = {
        member_id: user.member_id,
        course_id: parseInt(selectedCourse),
        status: 'booked'
      };

      await axios.post('http://localhost:3020/api/bookings', bookingData);
      alert('课程预约成功！');
      setSelectedCourse('');
      // 刷新所有数据以显示最新预约
      refreshData();
    } catch (error) {
      console.error('预约失败:', error);
      alert('预约失败，请重试');
    }
  };

  // 重新定义refreshData函数用于预约后刷新数据
  const refreshData = async () => {
    if (!user) return;
    if (!user.member_id) {
      console.log('当前用户没有关联的会员信息，无法刷新预约');
      setUpcomingBookings([]);
      return;
    }
    
    try {
      // 并行获取会员、教练、课程和预约信息
      const [memberRes, trainersRes, coursesRes, bookingsRes] = await Promise.all([
        axios.get(`http://localhost:3020/api/members/${user.member_id}`),
        axios.get('http://localhost:3020/api/trainers'),
        axios.get('http://localhost:3020/api/courses'),
        axios.get('http://localhost:3020/api/bookings')
      ]);

      setMember(memberRes.data);
      setTrainers(trainersRes.data);
      
      const availableCourses = coursesRes.data.filter(course => course.status === '可约');
      setCourses(availableCourses);

      // 获取近7天的全部预约记录（包括过去和未来7天内的所有预约）
      const now = new Date();
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(now.getDate() - 7);
      sevenDaysAgo.setHours(0, 0, 0, 0); // 设置为当天的开始
      
      const sevenDaysFromNow = new Date();
      sevenDaysFromNow.setDate(now.getDate() + 7);
      sevenDaysFromNow.setHours(23, 59, 59, 999); // 设置为当天的最后一刻
      
      // 过滤出属于当前用户的预约，并且在前后7天内的预约，包括所有状态
      const userBookings = bookingsRes.data.filter(booking => {
        const bookingDate = new Date(booking.booking_date);
        return booking.member_id === user.member_id && 
               bookingDate >= sevenDaysAgo && 
               bookingDate <= sevenDaysFromNow;
      }).sort((a, b) => new Date(a.booking_date) - new Date(b.booking_date));
      
      setUpcomingBookings(userBookings);
    } catch (error) {
      console.error('获取数据失败:', error);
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

      {/* 近7天的预约记录 */}
      <div className="card mb-4">
        <div className="card-body">
          <h5>近7天的预约记录</h5>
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
                      <td>
                        <span className={`badge ${
                          booking.status === 'booked' ? 'bg-primary' : 
                          booking.status === 'checked_in' ? 'bg-success' : 
                          booking.status === 'cancelled' ? 'bg-secondary' : 'bg-danger'
                        }`}>
                          {booking.status === 'booked' ? '已预约' : 
                           booking.status === 'checked_in' ? '已签到' : 
                           booking.status === 'cancelled' ? '已取消' : '未到场'}
                        </span>
                      </td>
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