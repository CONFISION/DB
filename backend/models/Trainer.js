const Sequelize = require('sequelize');
const db = require('../config/dbConfig');

// 教练模型
const Trainer = db.define('Trainer', {
    id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: Sequelize.STRING(30),
        allowNull: false
    },
    specialty: {
        type: Sequelize.STRING(100)
    },
    phone: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true
    },
    hire_date: {
        type: Sequelize.DATEONLY
    },
    hourly_rate: {
        type: Sequelize.DECIMAL(6, 2),
        defaultValue: 0.00
    },
    status: {
        type: Sequelize.ENUM('在职', '离职'),
        defaultValue: '在职'
    }
}, {
    tableName: 'trainers',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

// 定义关联
Trainer.associate = (models) => {
    Trainer.hasMany(models.Course, { foreignKey: 'trainer_id', as: 'courses' });
};

module.exports = Trainer;