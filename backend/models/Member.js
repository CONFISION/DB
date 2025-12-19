const Sequelize = require('sequelize');
const db = require('../config/dbConfig');

// 会员模型
const Member = db.define('Member', {
    id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: Sequelize.STRING(30),
        allowNull: false
    },
    phone: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true
    },
    avatar_url: {
        type: Sequelize.STRING(255)
    },
    membership_type: {
        type: Sequelize.ENUM('月卡', '季卡', '年卡', '次卡'),
        allowNull: false
    },
    start_date: {
        type: Sequelize.DATE,
        allowNull: false
    },
    expiry_date: {
        type: Sequelize.DATE
    },
    remaining_sessions: {
        type: Sequelize.TINYINT,
        defaultValue: 0
    },
    status: {
        type: Sequelize.ENUM('正常', '已过期', '冻结'),
        defaultValue: '正常'
    }
}, {
    tableName: 'members',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

// 定义关联
Member.associate = (models) => {
    Member.hasMany(models.Booking, { foreignKey: 'member_id', as: 'bookings' });
    Member.hasOne(models.User, { foreignKey: 'member_id', as: 'user' });
};

module.exports = Member;