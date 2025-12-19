import React, { useState, useEffect } from 'react';
import axios from 'axios';

const BookingList = () => {
  const [bookings, setBookings] = useState([]);
  const [members, setMembers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    member_id: '',
    course_id: ''
  });

  // 获取预约、会员和课程列表
  useEffect(() => {
    fetchBookings();
    fetchMembers();
    fetchCourses();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://localhost:3020/api/bookings');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const fetchMembers = async () => {
    try {
      const response = await axios.get('http://localhost:3020/api/members');
      setMembers(response.data);
    } catch (error) {
      console.error('Error fetching members:', error);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:3020/api/courses');
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        // 更新预约
        await axios.put(`http://localhost:3020/api/bookings/${formData.id}`, formData);
      } else {
        // 创建新预约
        await axios.post('http://localhost:3020/api/bookings', formData);
      }
      fetchBookings();
      setFormData({
        member_id: '',
        course_id: ''
      });
      setShowForm(false);
    } catch (error) {
      console.error('Error saving booking:', error);
    }
  };

  const handleEdit = (booking) => {
    setFormData(booking);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('确定要删除这个预约吗？')) {
      try {
        await axios.delete(`http://localhost:3020/api/bookings/${id}`);
        fetchBookings();
      } catch (error) {
        console.error('Error deleting booking:', error);
      }
    }
  };

  const handleNewBooking = () => {
    setFormData({
      member_id: '',
      course_id: ''
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>预约管理</h2>
        <button className="btn btn-primary" onClick={handleNewBooking}>添加新预约</button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>{formData.id ? '编辑预约' : '添加新预约'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">会员</label>
                    <select
                      className="form-control"
                      name="member_id"
                      value={formData.member_id}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">选择会员</option>
                      {members.map(member => (
                        <option key={member.id} value={member.id}>{member.name} ({member.phone})</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">课程</label>
                    <select
                      className="form-control"
                      name="course_id"
                      value={formData.course_id}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">选择课程</option>
                      {courses.map(course => (
                        <option key={course.id} value={course.id}>
                          {course.name} - {new Date(course.schedule).toLocaleString()} 
                          (剩余: {course.max_capacity - bookings.filter(b => b.course_id === course.id && b.status !== 'cancelled').length})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">状态</label>
                    <select
                      className="form-control"
                      name="status"
                      value={formData.status || 'booked'}
                      onChange={handleInputChange}
                    >
                      <option value="booked">已预约</option>
                      <option value="checked_in">已签到</option>
                      <option value="cancelled">已取消</option>
                      <option value="no_show">未到场</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">保存</button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>取消</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>会员</th>
            <th>课程</th>
            <th>预约时间</th>
            <th>状态</th>
            <th>签到时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => {
            const member = members.find(m => m.id === booking.member_id);
            const course = courses.find(c => c.id === booking.course_id);
            return (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{member ? member.name : booking.member_id}</td>
                <td>{course ? `${course.name} (${new Date(course.schedule).toLocaleString()})` : booking.course_id}</td>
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
                <td>{booking.checkin_time ? new Date(booking.checkin_time).toLocaleString() : '-'}</td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(booking)}>编辑</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(booking.id)}>删除</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default BookingList;