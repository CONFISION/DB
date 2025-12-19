const Sequelize = require('sequelize');
const db = require('../config/dbConfig');

// 用户模型
const User = db.define('User', {
    id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true
    },
    password: {
        type: Sequelize.STRING(255),
        allowNull: false
    },
    role: {
        type: Sequelize.ENUM('普通用户', '管理员', '所有者'),
        defaultValue: '普通用户'
    },
    member_id: {
        type: Sequelize.BIGINT,
        allowNull: true,
        references: {
            model: 'members',
            key: 'id'
        }
    }
}, {
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

// 定义关联
User.associate = (models) => {
    User.belongsTo(models.Member, { foreignKey: 'member_id', as: 'member' });
};

module.exports = User;