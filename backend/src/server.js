require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { db, Member, Trainer, Course, Booking, User } = require('../config/models'); // 引入数据库配置和模型

// 首先测试数据库连接，然后再加载路由
const app = express();
const PORT = process.env.PORT || 3001;

// 同步数据库模型
db.authenticate()
  .then(() => {
    console.log('数据库连接成功');
    // 同步所有模型
    return db.sync();
  })
  .catch(err => {
    console.error('数据库连接失败:', err);
  });

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 延迟加载路由以避免启动时连接数据库
let memberRoutes, trainerRoutes, courseRoutes, bookingRoutes, userRoutes;

// 加载路由的辅助函数

function loadRoutes() {

  if (!memberRoutes) {

    memberRoutes = require('../api/memberRoutes');

  }

  if (!trainerRoutes) {

    trainerRoutes = require('../api/trainerRoutes');

  }

  if (!courseRoutes) {

    courseRoutes = require('../api/courseRoutes');

  }

  if (!bookingRoutes) {

    bookingRoutes = require('../api/bookingRoutes');

  }
  
  if (!userRoutes) {

    userRoutes = require('../api/userRoutes');

  }

}

// 路由中间件
app.use('/api/users', (req, res, next) => {
  loadRoutes();
  userRoutes(req, res, next);
});

app.use('/api/members', (req, res, next) => {
  loadRoutes();
  memberRoutes(req, res, next);
});

app.use('/api/trainers', (req, res, next) => {
  loadRoutes();
  trainerRoutes(req, res, next);
});

app.use('/api/courses', (req, res, next) => {
  loadRoutes();
  courseRoutes(req, res, next);
});

app.use('/api/bookings', (req, res, next) => {
  loadRoutes();
  bookingRoutes(req, res, next);
});

// 基础路由
app.get('/', (req, res) => {
    res.json({ message: 'Fitness Member Management API' });
});

// 错误处理中间件
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;