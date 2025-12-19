const db = require('./dbConfig');

// 导入所有模型
const Member = require('../models/Member');
const Trainer = require('../models/Trainer');
const Course = require('../models/Course');
const Booking = require('../models/Booking');
const User = require('../models/User');

// 定义模型关联
const models = { Member, Trainer, Course, Booking, User };

// 为每个模型调用关联方法（如果存在）
Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

module.exports = {
  db,
  Member,
  Trainer,
  Course,
  Booking,
  User
};