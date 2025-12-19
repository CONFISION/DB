const Sequelize = require('sequelize');
require('dotenv').config();

console.log('数据库配置信息:');
console.log('DB_HOST:', process.env.DB_HOST || 'localhost');
console.log('DB_USER:', process.env.DB_USER || 'root');
console.log('DB_PASSWORD存在:', !!process.env.DB_PASSWORD);
console.log('DB_NAME:', process.env.DB_NAME || 'fitness_db');
console.log('DB_PORT:', process.env.DB_PORT || 3306);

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