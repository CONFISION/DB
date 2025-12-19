/**
 * 为 trainers 表添加 hire_date 字段的迁移脚本
 * 如果表中还没有此字段，运行此脚本将会添加该字段
 */

const db = require('../config/dbConfig');

async function addHireDateColumn() {
    try {
        const dbName = process.env.DB_NAME || 'fitness_db';
        
        // 检查字段是否已存在 (直接拼接数据库名，因为 INFORMATION_SCHEMA 不支持参数绑定)
        const [results] = await db.query(`
            SELECT COLUMN_NAME 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_SCHEMA = '${dbName}' AND TABLE_NAME = 'trainers' AND COLUMN_NAME = 'hire_date'
        `);

        if (results.length === 0) {
            // 字段不存在，添加字段
            await db.query(`ALTER TABLE \`${dbName}\`.\`trainers\` ADD COLUMN \`hire_date\` DATE NULL AFTER \`phone\``);
            console.log('hire_date 字段已成功添加到 trainers 表中');
        } else {
            console.log('hire_date 字段已存在于 trainers 表中');
        }
    } catch (error) {
        console.error('迁移过程中出现错误:', error);
        throw error;
    }
}

// 如果直接运行此文件，则执行迁移
if (require.main === module) {
    addHireDateColumn()
        .then(() => {
            console.log('数据库迁移完成');
            process.exit(0);
        })
        .catch((error) => {
            console.error('数据库迁移失败:', error);
            process.exit(1);
        });
}

module.exports = addHireDateColumn;