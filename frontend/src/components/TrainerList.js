import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TrainerList = () => {
  const [trainers, setTrainers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    specialty: '',
    hire_date: '',
    hourly_rate: ''
  });

  // 获取教练列表
  useEffect(() => {
    fetchTrainers();
  }, []);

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
        // 更新教练
        await axios.put(`http://localhost:3020/api/trainers/${formData.id}`, formData);
      } else {
        // 创建新教练
        await axios.post('http://localhost:3020/api/trainers', formData);
      }
      fetchTrainers();
      setFormData({
        name: '',
        phone: '',
        specialty: '',
        hire_date: '',
        hourly_rate: '',
        status: '在职'
      });
      setShowForm(false);
    } catch (error) {
      console.error('Error saving trainer:', error);
    }
  };

  const handleEdit = (trainer) => {
    setFormData(trainer);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('确定要删除这个教练吗？')) {
      try {
        await axios.delete(`http://localhost:3020/api/trainers/${id}`);
        fetchTrainers();
      } catch (error) {
        console.error('Error deleting trainer:', error);
      }
    }
  };

  const handleNewTrainer = () => {
    setFormData({
      name: '',
      phone: '',
      specialty: '',
      hire_date: '',
      hourly_rate: '',
      status: '在职'
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>教练管理</h2>
        <button className="btn btn-primary" onClick={handleNewTrainer}>添加新教练</button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>{formData.id ? '编辑教练' : '添加新教练'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">姓名</label>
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
                    <label className="form-label">电话</label>
                    <input
                      type="text"
                      className="form-control"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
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
                      value={formData.specialty}
                      onChange={handleInputChange}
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
                      value={formData.hire_date}
                      onChange={handleInputChange}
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
                      value={formData.hourly_rate}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">状态</label>
                    <select
                      className="form-control"
                      name="status"
                      value={formData.status || '在职'}
                      onChange={handleInputChange}
                    >
                      <option value="在职">在职</option>
                      <option value="离职">离职</option>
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
            <th>姓名</th>
            <th>电话</th>
            <th>专长</th>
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
              <td>{trainer.phone}</td>
              <td>{trainer.specialty || '-'}</td>
              <td>{trainer.hire_date || '-'}</td>
              <td>{trainer.hourly_rate ? `¥${trainer.hourly_rate}` : '-'}</td>
              <td>{trainer.status || '在职'}</td>
              <td>
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(trainer)}>编辑</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(trainer.id)}>删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TrainerList;