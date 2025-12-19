import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MemberManagement = () => {
  const [members, setMembers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    membership_type: '月卡',
    start_date: '',
    remaining_sessions: 0,
    password: '123456'
  });

  // 获取会员列表
  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await axios.get('/api/members');
      setMembers(response.data);
    } catch (error) {
      console.error('Error fetching members:', error);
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
      // 确保日期格式正确并计算到期日期
      const startDate = new Date(formData.start_date);
      let expiryDate = new Date(startDate);
      
      // 根据会员类型计算到期日期
      switch(formData.membership_type) {
        case '月卡':
          expiryDate.setMonth(startDate.getMonth() + 1);
          break;
        case '季卡':
          expiryDate.setMonth(startDate.getMonth() + 3);
          break;
        case '年卡':
          expiryDate.setFullYear(startDate.getFullYear() + 1);
          break;
        default:
          // 次卡没有固定到期日，可以设置为1年后
          expiryDate.setFullYear(startDate.getFullYear() + 1);
      }

      const memberDataToSend = {
        name: formData.name,
        phone: formData.phone,
        membership_type: formData.membership_type,
        start_date: startDate.toISOString().split('T')[0], // 格式化为 YYYY-MM-DD
        expiry_date: expiryDate.toISOString().split('T')[0], // 格式化为 YYYY-MM-DD
        remaining_sessions: formData.membership_type === '次卡' ? (formData.remaining_sessions || 0) : 0,
        status: '正常'
      };

      if (formData.id) {
        // 更新会员
        await axios.put(`/api/members/${formData.id}`, memberDataToSend);
      } else {
        // 创建新会员
        const newMember = await axios.post('/api/members', memberDataToSend);

        // 创建对应的用户账户
        try {
          await axios.post('/api/users', {
            username: formData.phone, // 使用手机号作为用户名
            password: formData.password, // 使用用户输入的密码
            role: '普通用户',
            member_id: newMember.data.id
          });
        } catch (err) {
          console.error('创建用户账户失败:', err);
        }
      }
      
      fetchMembers();
      setFormData({
        name: '',
        phone: '',
        membership_type: '月卡',
        start_date: '',
        remaining_sessions: 0,
        password: '123456'
      });
      setShowForm(false);
    } catch (error) {
      console.error('Error saving member:', error);
      alert('保存会员失败：' + (error.response?.data?.error || error.message));
    }
  };

  const handleEdit = (member) => {
    setFormData({
      ...member,
      password: '123456' // 设置默认密码用于新用户账户
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('确定要删除这个会员吗？删除后将无法恢复！')) {
      try {
        // 先查找并删除关联的用户账户（如果存在）
        const usersRes = await axios.get('/api/users');
        const userToDelete = usersRes.data.find(u => u.member_id === id);
        if (userToDelete) {
          await axios.delete(`/api/users/${userToDelete.id}`);
        }

        // 再删除会员
        await axios.delete(`/api/members/${id}`);
        fetchMembers();
      } catch (error) {
        console.error('Error deleting member:', error);
      }
    }
  };

  const handleNewMember = () => {
    setFormData({
      name: '',
      phone: '',
      membership_type: '月卡',
      start_date: '',
      remaining_sessions: 0,
      password: '123456'
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>会员管理</h5>
        <button className="btn btn-primary" onClick={handleNewMember}>添加新会员</button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h6>{formData.id ? '编辑会员' : '添加新会员'}</h6>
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
                    <label className="form-label">手机号</label>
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
                    <label className="form-label">会员类型</label>
                    <select
                      className="form-control"
                      name="membership_type"
                      value={formData.membership_type}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="月卡">月卡</option>
                      <option value="季卡">季卡</option>
                      <option value="年卡">年卡</option>
                      <option value="次卡">次卡</option>
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">开始日期</label>
                    <input
                      type="date"
                      className="form-control"
                      name="start_date"
                      value={formData.start_date}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">剩余次数（次卡）</label>
                    <input
                      type="number"
                      className="form-control"
                      name="remaining_sessions"
                      value={formData.remaining_sessions}
                      onChange={handleInputChange}
                      min="0"
                      disabled={formData.membership_type !== '次卡'}
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">用户密码</label>
                    <input
                      type="text"
                      className="form-control"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="默认密码: 123456"
                    />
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
            <th>手机号</th>
            <th>会员类型</th>
            <th>开始日期</th>
            <th>到期日期</th>
            <th>状态</th>
            <th>剩余次数</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {members.map(member => (
            <tr key={member.id}>
              <td>{member.id}</td>
              <td>{member.name}</td>
              <td>{member.phone}</td>
              <td>{member.membership_type}</td>
              <td>{member.start_date ? new Date(member.start_date).toLocaleDateString() : '-'}</td>
              <td>{member.expiry_date ? new Date(member.expiry_date).toLocaleDateString() : '-'}</td>
              <td>{member.status}</td>
              <td>{member.remaining_sessions}</td>
              <td>
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(member)}>编辑</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(member.id)}>删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MemberManagement;