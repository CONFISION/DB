import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MemberList = () => {
  const [members, setMembers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    membership_type: '月卡',
    start_date: '',
    expiry_date: '',
    remaining_sessions: 0
  });

  // 获取会员列表
  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await axios.get('http://localhost:3020/api/members');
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
      if (formData.id) {
        // 更新会员
        await axios.put(`http://localhost:3020/api/members/${formData.id}`, formData);
      } else {
        // 创建新会员
        await axios.post('http://localhost:3020/api/members', formData);
      }
      fetchMembers();
      setFormData({
        name: '',
        phone: '',
        membership_type: '月卡',
        start_date: '',
        expiry_date: '',
        remaining_sessions: 0
      });
      setShowForm(false);
    } catch (error) {
      console.error('Error saving member:', error);
    }
  };

  const handleEdit = (member) => {
    setFormData(member);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('确定要删除这个会员吗？删除后将无法恢复！')) {
      try {
        // 先查找并删除关联的用户账户（如果存在）
        try {
          const usersRes = await axios.get('http://localhost:3020/api/users');
          const userToDelete = usersRes.data.find(u => u.member_id === id);
          if (userToDelete) {
            await axios.delete(`http://localhost:3020/api/users/${userToDelete.id}`);
          }
        } catch (userError) {
          // 如果用户列表获取失败，继续删除会员
          console.warn('获取关联用户失败，继续删除会员:', userError.message);
        }

        // 再删除会员
        await axios.delete(`http://localhost:3020/api/members/${id}`);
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
      expiry_date: '',
      remaining_sessions: 0
    });
    setShowForm(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>会员管理</h2>
        <button className="btn btn-primary" onClick={handleNewMember}>添加新会员</button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>{formData.id ? '编辑会员' : '添加新会员'}</h5>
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
                    <label className="form-label">剩余次数</label>
                    <input
                      type="number"
                      className="form-control"
                      name="remaining_sessions"
                      value={formData.remaining_sessions}
                      onChange={handleInputChange}
                      min="0"
                    />
                  </div>
                </div>
              </div>
              <div className="row">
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
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">到期日期</label>
                    <input
                      type="date"
                      className="form-control"
                      name="expiry_date"
                      value={formData.expiry_date}
                      onChange={handleInputChange}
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
            <th>电话</th>
            <th>会员类型</th>
            <th>到期日期</th>
            <th>剩余次数</th>
            <th>状态</th>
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
              <td>{member.expiry_date}</td>
              <td>{member.remaining_sessions}</td>
              <td>
                <span className={`badge ${member.status === '正常' ? 'bg-success' : member.status === '已过期' ? 'bg-danger' : 'bg-warning'}`}>
                  {member.status}
                </span>
              </td>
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

export default MemberList;