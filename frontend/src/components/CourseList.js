import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    trainer_id: '',
    schedule: '',
    duration_minutes: 60,
    max_capacity: 20
  });

  // 获取课程和教练列表
  useEffect(() => {
    fetchCourses();
    fetchTrainers();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:3020/api/courses');
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const fetchTrainers = async () => {
    try {
      const response = await axios.get('http://localhost:3020/api/trainers');
      setTrainers(response.data);
    } catch (error) {
      console.error('Error fetching trainers:', error);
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
        // 更新课程
        await axios.put(`http://localhost:3020/api/courses/${formData.id}`, formData);
      } else {
        // 创建新课程
        await axios.post('http://localhost:3020/api/courses', formData);
      }
      fetchCourses();
      setFormData({
        name: '',
        trainer_id: '',
        schedule: '',
        duration_minutes: 60,
        max_capacity: 20
      });
      setShowForm(false);
    } catch (error) {
      console.error('Error saving course:', error);
    }
  };

  const handleEdit = (course) => {
    setFormData(course);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('确定要删除这个课程吗？')) {
      try {
        await axios.delete(`http://localhost:3020/api/courses/${id}`);
        fetchCourses();
      } catch (error) {
        console.error('Error deleting course:', error);
      }
    }
  };

  const handleNewCourse = () => {
    setFormData({
      name: '',
      trainer_id: '',
      schedule: '',
      duration_minutes: 60,
      max_capacity: 20
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>课程管理</h2>
        <button className="btn btn-primary" onClick={handleNewCourse}>添加新课程</button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>{formData.id ? '编辑课程' : '添加新课程'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">课程名称</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">教练</label>
                    <select
                      className="form-control"
                      name="trainer_id"
                      value={formData.trainer_id}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">选择教练</option>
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
                      name="schedule"
                      value={formData.schedule ? formData.schedule.replace('T', ' ').substring(0, 16) : ''}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">课程时长(分钟)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="duration_minutes"
                      value={formData.duration_minutes}
                      onChange={handleInputChange}
                      min="1"
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">最大容量</label>
                    <input
                      type="number"
                      className="form-control"
                      name="max_capacity"
                      value={formData.max_capacity}
                      onChange={handleInputChange}
                      min="1"
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">状态</label>
                    <select
                      className="form-control"
                      name="status"
                      value={formData.status || '可约'}
                      onChange={handleInputChange}
                    >
                      <option value="可约">可约</option>
                      <option value="已满">已满</option>
                      <option value="已结束">已结束</option>
                      <option value="停售">停售</option>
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
            <th>课程名称</th>
            <th>教练</th>
            <th>时间</th>
            <th>时长</th>
            <th>最大容量</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(course => (
            <tr key={course.id}>
              <td>{course.id}</td>
              <td>{course.name}</td>
              <td>{trainers.find(t => t.id === course.trainer_id)?.name || course.trainer_id}</td>
              <td>{new Date(course.schedule).toLocaleString()}</td>
              <td>{course.duration_minutes} 分钟</td>
              <td>{course.max_capacity}</td>
              <td>
                <span className={`badge ${
                  course.status === '可约' ? 'bg-success' : 
                  course.status === '已满' ? 'bg-warning' : 
                  course.status === '已结束' ? 'bg-secondary' : 'bg-danger'
                }`}>
                  {course.status}
                </span>
              </td>
              <td>
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(course)}>编辑</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(course.id)}>删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CourseList;