/**
 * 删除未使用的表的迁移脚本
 * 如果trainer_payments和membership_products表存在，则删除它们
 */

const db = require('../config/dbConfig');

async function removeUnusedTables() {
    try {
        const dbName = process.env.DB_NAME || 'fitness_db';
        
        // 检查trainer_payments表是否存在并删除
        try {
            const [results] = await db.query(`
                SELECT TABLE_NAME 
                FROM INFORMATION_SCHEMA.TABLES 
                WHERE TABLE_SCHEMA = '${dbName}' AND TABLE_NAME = 'trainer_payments'
            `);

            if (results.length > 0) {
                await db.query(`DROP TABLE \`${dbName}\`.\`trainer_payments\``);
                console.log('trainer_payments 表已成功删除');
            } else {
                console.log('trainer_payments 表不存在，跳过删除');
            }
        } catch (error) {
            console.error('删除trainer_payments表时出现错误:', error);
        }
        
        // 检查membership_products表是否存在并删除
        try {
            const [results] = await db.query(`
                SELECT TABLE_NAME 
                FROM INFORMATION_SCHEMA.TABLES 
                WHERE TABLE_SCHEMA = '${dbName}' AND TABLE_NAME = 'membership_products'
            `);

            if (results.length > 0) {
                await db.query(`DROP TABLE \`${dbName}\`.\`membership_products\``);
                console.log('membership_products 表已成功删除');
            } else {
                console.log('membership_products 表不存在，跳过删除');
            }
        } catch (error) {
            console.error('删除membership_products表时出现错误:', error);
        }

        console.log('未使用表的删除操作完成');
    } catch (error) {
        console.error('迁移过程中出现错误:', error);
        throw error;
    }
}

// 如果直接运行此文件，则执行迁移
if (require.main === module) {
    removeUnusedTables()
        .then(() => {
            console.log('数据库迁移完成');
            process.exit(0);
        })
        .catch((error) => {
            console.error('数据库迁移失败:', error);
            process.exit(1);
        });
}

module.exports = removeUnusedTables;