const Sequelize = require('sequelize');
const db = require('../config/dbConfig');

// 预约模型
const Booking = db.define('Booking', {
    id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    member_id: {
        type: Sequelize.BIGINT,
        allowNull: false
    },
    course_id: {
        type: Sequelize.BIGINT,
        allowNull: false
    },
    booking_date: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
    },
    status: {
        type: Sequelize.ENUM('booked', 'checked_in', 'cancelled', 'no_show'),
        defaultValue: 'booked'
    },
    checkin_time: {
        type: Sequelize.DATE,
        allowNull: true
    },
    remark: {
        type: Sequelize.STRING(255)
    }
}, {
    tableName: 'bookings',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

// 定义关联
Booking.associate = (models) => {
    Booking.belongsTo(models.Member, { foreignKey: 'member_id', as: 'member' });
    Booking.belongsTo(models.Course, { foreignKey: 'course_id', as: 'course' });
};

module.exports = Booking;