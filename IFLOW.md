# 健身会员管理系统 - 项目上下文

## 项目概述

这是一个基于 React 和 Node.js 的健身会员管理系统，用于管理健身房的会员、教练、课程和预约。系统采用前后端分离架构，后端使用 Node.js + Express + MySQL + Sequelize，前端使用 React + Bootstrap + Material UI。

### 主要功能
- **会员管理**：添加、编辑、删除和查看会员信息，包括会员类型、到期时间等
- **教练管理**：管理教练信息，包括专业领域、薪资、入职日期和工作状态
- **课程管理**：创建和管理课程，安排教练时间，设置课程容量
- **预约管理**：处理会员预约，跟踪签到情况，管理预约状态
- **用户权限管理**：支持三种角色（普通用户、管理员、所有者）的权限控制
- **次卡管理**：次卡用户签到自动减次功能
- **检索功能**：预约管理界面支持按会员或课程检索

### 技术栈
- **后端**：Node.js, Express.js, MySQL, Sequelize ORM, JWT, Bcrypt.js, express-validator, cors, dotenv
- **前端**：React.js, React Router, Axios, Bootstrap

## 当前项目状态和待办任务

### 1. 教练入职时间字段问题 (已完成)
**状态**：已完成
- 数据库表 `trainers` 中已添加 `hire_date` 字段
- Trainer 模型中已添加 `hire_date` 属性
- 后端 API 能正确处理入职时间字段
- 前端 TrainerList.js 组件已支持入职日期的显示和编辑
- 数据库迁移脚本已创建并执行

### 2. 教练薪资管理功能缺失 (已完成)
**状态**：已完成
- 数据库表 `trainers` 中的 `hourly_rate` 字段已支持
- 前端教练管理界面中已显示和编辑 `hourly_rate` 字段
- 后端 API 支持薪资信息的增删改查
- 使用 DECIMAL(6,2) 类型存储，支持两位小数

### 3. 用户权限管理系统 (已完成)
**状态**：已完成
- 实现了用户登录系统，包含三种权限级别（普通用户、管理员、所有者）
- 默认管理员账户（admin/admin）和所有者账户（owner/owner）
- 前端根据用户角色显示对应的功能界面
- 普通用户：访问用户仪表板，查看个人信息和预约
- 管理员：管理课程、会员、预约等功能
- 所有者：管理员工、用户、教练薪资等高级功能
- 创建默认管理员脚本已实现

### 4. 次卡签到减次功能 (已完成)
**状态**：已完成
- 实现次卡签到后自动减少次数的逻辑
- 签到操作会自动更新会员剩余次数
- 预约管理界面支持按会员或课程检索
- 会员模型包含 remaining_sessions 字段

### 5. 前端组件完善 (已完成)
**状态**：已完成
- 所有管理界面均具有完整的增删改查功能
- 预约管理界面增加检索功能
- 教练管理界面支持入职日期和薪资编辑
- 用户界面根据角色显示相应功能

### 6. 待办任务
- [ ] 数据库要能够处理高并发的需求
- [ ] 其他功能完善

## 项目结构

```
C:\Users\Dev\Desktop\DB/
├── .gitignore
├── IFLOW.md
├── README.md
├── Run.md
├── TODO.md
├── backend/
│   ├── check-structure.js
│   ├── database.sql
│   ├── package-lock.json
│   ├── package.json
│   ├── api/
│   │   ├── bookingRoutes.js # 预约相关路由
│   │   ├── courseRoutes.js  # 课程相关路由
│   │   ├── memberRoutes.js  # 会员相关路由
│   │   ├── trainerRoutes.js # 教练相关路由
│   │   └── userRoutes.js    # 用户认证相关路由
│   ├── config/
│   │   ├── dbConfig.js      # 数据库配置
│   │   └── models.js        # 模型配置
│   ├── migrations/
│   │   ├── add-hire-date-to-trainers.js # 教练入职日期字段迁移脚本
│   │   └── remove-unused-tables.js      # 删除未使用表的迁移脚本
│   ├── models/
│   │   ├── Booking.js       # 预约模型
│   │   ├── Course.js        # 课程模型
│   │   ├── Member.js        # 会员模型
│   │   ├── Trainer.js       # 教练模型
│   │   └── User.js          # 用户模型
│   ├── src/
│   │   └── server.js        # 服务器主文件
│   └── utils/
│       └── createDefaultAdmin.js # 创建默认管理员账户脚本
└── frontend/
    ├── package.json
    ├── components/
    │   ├── BookingList.js
    │   ├── CourseList.js
    │   ├── Header.js
    │   ├── Home.js
    │   └── MemberList.js
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── index.js
    │   ├── components/
    │   │   ├── AdminDashboard.js     # 管理员仪表板
    │   │   ├── App.js
    │   │   ├── BookingList.js        # 预约管理界面
    │   │   ├── CourseList.js
    │   │   ├── Login.js              # 登录界面
    │   │   ├── MemberList.js
    │   │   ├── MemberManagement.js
    │   │   ├── OwnerDashboard.js     # 所有者仪表板
    │   │   ├── ProtectedRoute.js     # 路由权限保护
    │   │   ├── TrainerList.js
    │   │   └── UserDashboard.js      # 普通用户仪表板
    │   └── styles/
    │       └── App.css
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
4. 启动后端：
   - 开发模式：`npm run dev`
   - 生产模式：`npm start`
   - 运行数据库迁移：`npm run migrate`
   - 删除未使用表：`npm run remove-unused-tables`
   - 创建默认管理员：`npm run create-admin`

### 前端配置
1. 进入前端目录：`cd C:\Users\Dev\Desktop\DB\frontend`
2. 安装依赖：`npm install`
3. 启动前端：`npm start`
4. 构建生产版本：`npm run build`

## API 接口

### 用户认证 API
- `POST /api/users/login` - 用户登录
- `GET /api/users/me` - 获取当前用户信息
- `POST /api/users` - 创建新用户（仅管理员或所有者）
- `GET /api/users` - 获取所有用户（仅管理员或所有者）
- `PUT /api/users/:id` - 更新用户（仅管理员或所有者）
- `DELETE /api/users/:id` - 删除用户（仅所有者）

### 会员管理 API
- `GET /api/members` - 获取所有会员
- `GET /api/members/:id` - 根据ID获取会员
- `POST /api/members` - 创建新会员
- `PUT /api/members/:id` - 更新会员信息
- `DELETE /api/members/:id` - 删除会员

当前 Member 模型字段：
- id (BIGINT, 主键)
- name (STRING, 30, 必填)
- phone (STRING, 20, 必填, 唯一)
- avatar_url (STRING, 255, 可选)
- membership_type (ENUM, '月卡','季卡','年卡','次卡', 必填)
- start_date (DATE, 必填)
- expiry_date (DATE, 可选)
- remaining_sessions (TINYINT, 默认值 0)
- status (ENUM, '正常','已过期','冻结', 默认值 '正常')
- created_at
- updated_at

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

### 课程管理 API
- `GET /api/courses` - 获取所有课程
- `GET /api/courses/:id` - 根据ID获取课程
- `POST /api/courses` - 创建新课程
- `PUT /api/courses/:id` - 更新课程信息
- `DELETE /api/courses/:id` - 删除课程

### 预约管理 API
- `GET /api/bookings` - 获取所有预约
- `GET /api/bookings/:id` - 根据ID获取预约
- `POST /api/bookings` - 创建新预约
- `PUT /api/bookings/:id` - 更新预约状态
- `DELETE /api/bookings/:id` - 删除预约

当前 Booking 模型字段：
- id (BIGINT, 主键)
- member_id (BIGINT, 必填)
- course_id (BIGINT, 必填)
- booking_date (DATE, 默认当前时间)
- status (ENUM, 'booked','checked_in','cancelled','no_show', 默认值 'booked')
- checkin_time (DATE, 可选)
- remark (STRING, 255, 可选)
- created_at
- updated_at

### 数据库表结构 (members)
```sql
CREATE TABLE members (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    avatar_url VARCHAR(255),
    membership_type ENUM('月卡','季卡','年卡','次卡') NOT NULL,
    start_date DATE NOT NULL,
    expiry_date DATE,
    remaining_sessions TINYINT DEFAULT 0,
    status ENUM('正常','已过期','冻结') DEFAULT '正常',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_expiry (expiry_date),
    INDEX idx_phone (phone)
);
```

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

### 数据库表结构 (courses)
```sql
CREATE TABLE courses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    trainer_id BIGINT NOT NULL,
    schedule DATETIME NOT NULL,
    duration_minutes SMALLINT DEFAULT 60,
    max_capacity TINYINT DEFAULT 20,
    status ENUM('可约','已满','已结束','停售') DEFAULT '可约',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (trainer_id) REFERENCES trainers(id),
    INDEX idx_schedule (schedule),
    INDEX idx_trainer (trainer_id)
);
```

### 数据库表结构 (bookings)
```sql
CREATE TABLE bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    member_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('booked','checked_in','cancelled','no_show') DEFAULT 'booked',
    checkin_time DATETIME NULL,
    remark VARCHAR(255),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES members(id),
    FOREIGN KEY (course_id) REFERENCES courses(id),
    UNIQUE KEY uk_member_course (member_id, course_id),
    INDEX idx_course_status (course_id, status),
    INDEX idx_member (member_id)
);
```

### 数据库表结构 (users)
```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('普通用户','管理员','所有者') DEFAULT '普通用户',
    member_id BIGINT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES members(id),
    INDEX idx_username (username),
    INDEX idx_role (role)
);
```

## 开发注意事项

1. TrainerList.js 组件中已包含 hire_date 字段的前端实现，后端模型和数据库已支持
2. hourly_rate 字段已在数据库、模型和前端界面中支持
3. API 端点已更新以支持新增字段的处理
4. 数据验证规则适用于所有字段，使用 express-validator 进行输入验证
5. 已添加相应的输入验证和错误处理机制
6. 使用了数据库迁移脚本来安全地添加新字段
7. 项目已包含 express-validator 用于输入验证
8. 用户权限系统已实现，不同角色访问不同的仪表板界面
9. 次卡减次逻辑在预约签到时自动执行
10. 未使用的表（trainer_payments, membership_products）已从数据库中删除，使用迁移脚本
11. 前端使用 Bootstrap 框架，移除了未使用的 Material UI 和 Emotion 依赖
12. 项目包含数据库迁移脚本和默认管理员账户创建脚本
13. BookingList.js 组件支持按会员或课程检索功能
14. 预约签到时会自动更新会员的剩余次数（仅次卡用户）
15. 所有 API 端点都有适当的错误处理和状态码返回
16. 模型间已建立适当的关联关系（外键约束）
17. 后端使用延迟加载路由以优化启动性能