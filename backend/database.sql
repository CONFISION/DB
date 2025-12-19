
-- 健身会员管理系统数据库表结构

-- 会员表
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

-- 教练表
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

-- 课程表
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

-- 预约表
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



-- 用户表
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