const Sequelize = require('sequelize');
const db = require('../config/dbConfig');

// 课程模型
const Course = db.define('Course', {
    id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: Sequelize.STRING(50),
        allowNull: false
    },
    trainer_id: {
        type: Sequelize.BIGINT,
        allowNull: false
    },
    schedule: {
        type: Sequelize.DATE,
        allowNull: false
    },
    duration_minutes: {
        type: Sequelize.SMALLINT,
        defaultValue: 60
    },
    max_capacity: {
        type: Sequelize.TINYINT,
        defaultValue: 20
    },
    status: {
        type: Sequelize.ENUM('可约', '已满', '已结束', '停售'),
        defaultValue: '可约'
    }
}, {
    tableName: 'courses',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = Course;