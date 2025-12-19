/**
 * 创建默认管理员和所有者账户脚本
 */

const bcrypt = require('bcryptjs');
const db = require('../config/dbConfig');
const User = require('../models/User');

async function createDefaultAccounts() {
    try {
        // 检查是否已存在管理员账户
        const existingAdmin = await User.findOne({ 
            where: { 
                username: 'admin',
                role: '管理员'
            } 
        });

        if (!existingAdmin) {
            // 加密默认密码
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin', salt);

            // 创建默认管理员账户
            const adminUser = await User.create({
                username: 'admin',
                password: hashedPassword,
                role: '管理员'
            });

            console.log('默认管理员账户创建成功:', adminUser.username);
        } else {
            console.log('默认管理员账户已存在');
        }

        // 检查是否已存在所有者账户
        const existingOwner = await User.findOne({ 
            where: { 
                username: 'owner',
                role: '所有者'
            } 
        });

        if (!existingOwner) {
            // 加密默认密码
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('owner', salt);

            // 创建默认所有者账户
            const ownerUser = await User.create({
                username: 'owner',
                password: hashedPassword,
                role: '所有者'
            });

            console.log('默认所有者账户创建成功:', ownerUser.username);
        } else {
            console.log('默认所有者账户已存在');
        }
    } catch (error) {
        console.error('创建默认账户时出错:', error);
        throw error;
    }
}

// 如果直接运行此文件，则执行创建
if (require.main === module) {
    createDefaultAccounts()
        .then(() => {
            console.log('默认账户创建完成');
            process.exit(0);
        })
        .catch((error) => {
            console.error('默认账户创建失败:', error);
            process.exit(1);
        });
}

module.exports = createDefaultAccounts;