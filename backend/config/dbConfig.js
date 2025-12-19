const Sequelize = require('sequelize');
require('dotenv').config();

// 数据库配置
const sequelize = new Sequelize(
    process.env.DB_NAME || 'fitness_db',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'mysql',
        port: process.env.DB_PORT || 3306,
        logging: console.log // 在开发环境中显示SQL查询，生产环境中应设为false
    }
);

module.exports = sequelize;