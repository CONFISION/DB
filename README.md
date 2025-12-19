# 健身会员管理系统

一个完整的健身会员管理系统，包含前后端，用于管理健身房的会员、教练、课程和预约。

## 项目概述

这是一个基于 React 和 Node.js 的健身会员管理系统，提供以下功能：

- **会员管理**：添加、编辑、删除和查看会员信息，包括会员类型、到期时间等
- **教练管理**：管理教练信息，包括专业领域、薪资和工作状态
- **课程管理**：创建和管理课程，安排教练时间，设置课程容量
- **预约管理**：处理会员预约，跟踪签到情况，管理预约状态

## 技术栈

### 后端
- **Node.js**：JavaScript 运行时环境
- **Express.js**：Web 应用框架
- **MySQL**：关系型数据库
- **Sequelize**：ORM（对象关系映射）工具
- **JSON Web Token (JWT)**：身份验证
- **Bcrypt.js**：密码加密
- **CORS**：跨域资源共享
- **Dotenv**：环境变量管理
- **Express-validator**：输入验证

### 前端
- **React.js**：前端 UI 库
- **React Router**：路由管理
- **Axios**：HTTP 客户端
- **Bootstrap**：CSS 框架
- **Material UI (MUI)**：UI 组件库
- **Emotion**：CSS-in-JS 库

## 项目结构

```
C:\Users\Dev\Desktop\DB/
├── backend/                # 后端代码
│   ├── api/                # API 路由定义
│   │   ├── memberRoutes.js # 会员相关路由
│   │   ├── trainerRoutes.js # 教练相关路由
│   │   ├── courseRoutes.js # 课程相关路由
│   │   └── bookingRoutes.js # 预约相关路由
│   ├── config/             # 配置文件
│   │   └── dbConfig.js     # 数据库配置
│   ├── models/             # 数据模型
│   │   ├── Member.js       # 会员模型
│   │   ├── Trainer.js      # 教练模型
│   │   ├── Course.js       # 课程模型
│   │   └── Booking.js      # 预约模型
│   ├── src/
│   │   └── server.js       # 服务器主文件
│   ├── utils/              # 工具函数
│   └── package.json        # 后端依赖
├── frontend/               # 前端代码
│   ├── src/
│   │   ├── components/     # React 组件
│   │   ├── styles/         # 样式文件
│   │   └── index.js        # 前端入口文件
│   ├── public/
│   └── package.json        # 前端依赖
├── database.sql            # 数据库创建脚本
├── Run.md                  # 运行说明文档
└── TODO.md                 # 待办事项
```

## 安装指南

### 系统要求
- Node.js (版本 14 或更高)
- MySQL 数据库 (版本 5.7 或更高)
- npm 或 yarn 包管理器

### 安装步骤

#### 1. 安装 Node.js 和 MySQL
1. 从 [Node.js 官网](https://nodejs.org/) 下载并安装
2. 从 [MySQL 官网](https://dev.mysql.com/downloads/) 下载并安装数据库

#### 2. 配置数据库
1. 启动 MySQL 服务
2. 创建数据库：
   ```sql
   CREATE DATABASE fitness_db;
   ```
3. 执行数据库脚本：
   ```bash
   # 在项目根目录下的 database.sql 文件中，执行其中的所有CREATE TABLE语句
   ```

#### 3. 配置后端
1. 进入后端目录：
   ```bash
   cd C:\Users\Dev\Desktop\DB\backend
   ```
2. 安装后端依赖：
   ```bash
   npm install
   ```
3. 创建环境配置文件 `.env`：
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=fitness_db
   DB_PORT=3306
   PORT=3000
   ```
4. 启动后端服务器：
   ```bash
   npm start
   ```
   或者开发模式：
   ```bash
   npm run dev
   ```

#### 4. 配置前端
1. 进入前端目录：
   ```bash
   cd C:\Users\Dev\Desktop\DB\frontend
   ```
2. 安装前端依赖：
   ```bash
   npm install
   ```
3. 启动前端开发服务器：
   ```bash
   npm start
   ```

## 使用说明

### 后端启动命令
- 开发环境：`npm run dev`
- 生产环境：`npm start`

### 前端启动命令
- 开发环境：`npm start`
- 构建生产版本：`npm run build`

### 访问项目
- 前端界面：http://localhost:3001 (或 http://localhost:3000，取决于React的默认端口)
- 后端API：http://localhost:3000

### API 端点示例
- 会员列表：GET http://localhost:3000/api/members
- 课程列表：GET http://localhost:3000/api/courses
- 预约列表：GET http://localhost:3000/api/bookings

## API 接口说明

### 会员管理
- `GET /api/members` - 获取所有会员
- `GET /api/members/:id` - 根据ID获取会员
- `POST /api/members` - 创建新会员
- `PUT /api/members/:id` - 更新会员信息
- `DELETE /api/members/:id` - 删除会员

### 教练管理
- `GET /api/trainers` - 获取所有教练
- `GET /api/trainers/:id` - 根据ID获取教练
- `POST /api/trainers` - 创建新教练
- `PUT /api/trainers/:id` - 更新教练信息
- `DELETE /api/trainers/:id` - 删除教练

### 课程管理
- `GET /api/courses` - 获取所有课程
- `GET /api/courses/:id` - 根据ID获取课程
- `POST /api/courses` - 创建新课程
- `PUT /api/courses/:id` - 更新课程信息
- `DELETE /api/courses/:id` - 删除课程

### 预约管理
- `GET /api/bookings` - 获取所有预约
- `GET /api/bookings/:id` - 根据ID获取预约
- `POST /api/bookings` - 创建新预约
- `PUT /api/bookings/:id` - 更新预约状态
- `DELETE /api/bookings/:id` - 删除预约

## 注意事项
- 确保 MySQL 服务正在运行
- 确保数据库配置与 `.env` 文件中的配置一致
- 如果端口被占用，可在 `.env` 文件中修改端口号
- 首次运行时，确保数据库表已创建
- 前端默认使用 `proxy` 配置将 API 请求代理到后端服务器

## 待办事项
- 教练模型需要增加入职时间字段
- 实现教练薪资管理功能