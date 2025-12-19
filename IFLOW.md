# 健身会员管理系统 - 项目上下文

## 项目概述

这是一个基于 React 和 Node.js 的健身会员管理系统，用于管理健身房的会员、教练、课程和预约。系统采用前后端分离架构，后端使用 Node.js + Express + MySQL + Sequelize，前端使用 React + Bootstrap。

### 主要功能
- **会员管理**：添加、编辑、删除和查看会员信息，包括会员类型、到期时间等
- **教练管理**：管理教练信息，包括专业领域、薪资、入职日期和工作状态
- **课程管理**：创建和管理课程，安排教练时间，设置课程容量
- **预约管理**：处理会员预约，跟踪签到情况，管理预约状态
- **用户权限管理**：支持三种角色（普通用户、管理员、所有者）的权限控制
- **次卡管理**：次卡用户签到自动减次功能

### 技术栈
- **后端**：Node.js, Express.js, MySQL, Sequelize ORM, JWT, Bcrypt.js, express-validator
- **前端**：React.js, React Router, Axios, Bootstrap

## 当前项目状态和待办任务

### 1. 教练入职时间字段问题 (已完成)
**状态**：已完成
- 数据库表 `trainers` 中已添加 `hire_date` 字段
- Trainer 模型中已添加 `hire_date` 属性
- 后端 API 能正确处理入职时间字段
- 前端 TrainerList.js 组件已支持入职日期的显示和编辑

### 2. 教练薪资管理功能缺失 (已完成)
**状态**：已完成
- 数据库表 `trainers` 中的 `hourly_rate` 字段已支持
- 前端教练管理界面中已显示和编辑 `hourly_rate` 字段
- 后端 API 支持薪资信息的增删改查

### 3. 用户权限管理系统 (已完成)
**状态**：已完成
- 实现了用户登录系统，包含三种权限级别（普通用户、管理员、所有者）
- 默认管理员账户（admin/admin）和所有者账户（owner/owner）
- 前端根据用户角色显示对应的功能界面
- 普通用户：访问用户仪表板，查看个人信息和预约
- 管理员：管理课程、会员、预约等功能
- 所有者：管理员工、用户、教练薪资等高级功能

### 4. 次卡签到减次功能 (已完成)
**状态**：已完成
- 实现次卡签到后自动减少次数的逻辑
- 签到操作会自动更新会员剩余次数
- 预约管理界面支持按会员或课程检索

### 5. 待办任务
- [ ] 数据库要能够处理高并发的需求
- [ ] 其他功能完善

## 项目结构

```
C:\Users\Dev\Desktop\DB/
├── backend/                # 后端代码
│   ├── .env               # 环境配置文件
│   ├── api/               # API 路由定义
│   │   ├── bookingRoutes.js # 预约相关路由
│   │   ├── courseRoutes.js  # 课程相关路由
│   │   ├── memberRoutes.js  # 会员相关路由
│   │   ├── trainerRoutes.js # 教练相关路由
│   │   └── userRoutes.js    # 用户认证相关路由
│   ├── config/            # 配置文件
│   │   └── dbConfig.js    # 数据库配置
│   ├── migrations/        # 数据库迁移脚本
│   │   └── add-hire-date-to-trainers.js # 教练入职日期字段迁移脚本
│   ├── models/            # 数据模型
│   │   ├── Booking.js     # 预约模型
│   │   ├── Course.js      # 课程模型
│   │   ├── Member.js      # 会员模型
│   │   ├── Trainer.js     # 教练模型
│   │   └── User.js        # 用户模型
│   ├── src/
│   │   └── server.js      # 服务器主文件
│   ├── utils/             # 工具函数
│   │   └── createDefaultAdmin.js # 创建默认管理员账户脚本
│   ├── database.sql       # 数据库创建脚本
│   └── package.json       # 后端依赖
├── frontend/              # 前端代码
│   ├── package.json       # 前端依赖
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js       # 前端入口文件
│   │   ├── components/    # React 组件
│   │   │   ├── App.js
│   │   │   ├── AdminDashboard.js # 管理员仪表板
│   │   │   ├── BookingList.js # 预约管理界面
│   │   │   ├── CourseList.js
│   │   │   ├── Login.js   # 登录界面
│   │   │   ├── MemberList.js
│   │   │   ├── OwnerDashboard.js # 所有者仪表板
│   │   │   ├── ProtectedRoute.js # 路由权限保护
│   │   │   ├── TrainerList.js
│   │   │   └── UserDashboard.js # 普通用户仪表板
│   │   └── styles/
│   │       └── App.css
└── TODO.md               # 待办事项
```

## 环境配置

### 系统要求
- Node.js (版本 14 或更高)
- MySQL 数据库 (版本 5.7 或更高)
- npm 或 yarn 包管理器

### 后端配置
1. 进入后端目录：`cd C:\Users\Dev\Desktop\DB\backend`
2. 安装依赖：`npm install`
3. 创建 `.env` 文件配置数据库：
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=ku1neh1sa
   DB_NAME=fitness_db
   DB_PORT=3306
   PORT=3020
   JWT_SECRET=fitness_management_secret_key
   ```
4. 启动后端：`npm run dev`

### 前端配置
1. 进入前端目录：`cd C:\Users\Dev\Desktop\DB\frontend`
2. 安装依赖：`npm install`
3. 启动前端：`npm start`

## API 接口

### 用户认证 API
- `POST /api/users/login` - 用户登录
- `GET /api/users/me` - 获取当前用户信息
- `POST /api/users` - 创建新用户（仅管理员或所有者）
- `GET /api/users` - 获取所有用户（仅管理员或所有者）
- `PUT /api/users/:id` - 更新用户（仅管理员或所有者）
- `DELETE /api/users/:id` - 删除用户（仅所有者）

### 教练管理 API
- `GET /api/trainers` - 获取所有教练
- `GET /api/trainers/:id` - 根据ID获取教练
- `POST /api/trainers` - 创建新教练
- `PUT /api/trainers/:id` - 更新教练信息
- `DELETE /api/trainers/:id` - 删除教练

当前 Trainer 模型字段：
- id (BIGINT, 主键)
- name (STRING, 30, 必填)
- specialty (STRING, 100)
- phone (STRING, 20, 必填, 唯一)
- hire_date (DATE, 可选)
- hourly_rate (DECIMAL, 6,2, 默认值 0.00)
- status (ENUM, '在职', '离职', 默认值 '在职')
- created_at
- updated_at

### 数据库表结构 (trainers)
```sql
CREATE TABLE trainers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30) NOT NULL,
    specialty VARCHAR(100),
    phone VARCHAR(20) UNIQUE NOT NULL,
    hire_date DATE,
    hourly_rate DECIMAL(6,2) DEFAULT 0.00,
    status ENUM('在职','离职') DEFAULT '在职',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_phone (phone)
);
```

## 开发注意事项

1. TrainerList.js 组件中已包含 hire_date 字段的前端实现，后端模型和数据库已支持
2. hourly_rate 字段已在数据库、模型和前端界面中支持
3. API 端点已更新以支持新增字段的处理
4. 数据验证规则适用于所有字段
5. 已添加相应的输入验证和错误处理机制
6. 使用了数据库迁移脚本来安全地添加新字段
7. 项目已包含 express-validator 用于输入验证
8. 用户权限系统已实现，不同角色访问不同的仪表板界面
9. 次卡减次逻辑在预约签到时自动执行
10. 未使用的表（trainer_payments, membership_products）已从数据库脚本中移除
11. 前端使用 Bootstrap 框架而非 Material UI，文档中相关的描述已更新
12. 项目包含数据库迁移脚本和默认管理员账户创建脚本