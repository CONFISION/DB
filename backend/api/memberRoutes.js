const express = require('express');
const { body, validationResult } = require('express-validator');
const Member = require('../models/Member');

const router = express.Router();

// 获取所有会员
router.get('/', async (req, res) => {
    try {
        const members = await Member.findAll();
        res.json(members);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 根据ID获取会员
router.get('/:id', async (req, res) => {
    try {
        const member = await Member.findByPk(req.params.id);
        if (!member) {
            return res.status(404).json({ error: 'Member not found' });
        }
        res.json(member);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 创建新会员
router.post('/', [
    body('name').notEmpty().withMessage('Name is required'),
    body('phone').matches(/^1[3-9]\d{9}$/).withMessage('Valid Chinese phone number is required'),
    body('membership_type').isIn(['月卡', '季卡', '年卡', '次卡']).withMessage('Invalid membership type'),
    body('start_date').isDate().withMessage('Start date must be a valid date')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    // 额外验证：如果是次卡类型，必须提供剩余次数且必须大于0
    const { membership_type, remaining_sessions } = req.body;
    
    // 将 remaining_sessions 转换为数字（因为表单提交的值通常是字符串）
    let remaining_sessions_num = remaining_sessions;
    if (remaining_sessions !== undefined && typeof remaining_sessions === 'string') {
        remaining_sessions_num = parseInt(remaining_sessions, 10);
    }
    
    if (membership_type === '次卡' && (isNaN(remaining_sessions_num) || remaining_sessions_num <= 0)) {
        return res.status(400).json({ 
            errors: [{ msg: '次卡会员的剩余次数必须大于0', param: 'remaining_sessions' }] 
        });
    }
    
    // 验证 remaining_sessions 为非负整数（如果提供的话）
    if (remaining_sessions !== undefined && (isNaN(remaining_sessions_num) || remaining_sessions_num < 0 || !Number.isInteger(remaining_sessions_num))) {
        return res.status(400).json({ 
            errors: [{ msg: 'Remaining sessions must be a non-negative integer', param: 'remaining_sessions' }] 
        });
    }

    try {
        const { membership_type, start_date, expiry_date: providedExpiryDate } = req.body;
        
        // 如果 remaining_sessions 是字符串，需要转换为数字后重新构建请求数据
        let memberData = { ...req.body };
        if (req.body.remaining_sessions !== undefined && typeof req.body.remaining_sessions === 'string') {
            const remaining_sessions_num = parseInt(req.body.remaining_sessions, 10);
            if (!isNaN(remaining_sessions_num)) {
                memberData.remaining_sessions = remaining_sessions_num;
            }
        }
        
        // 如果前端没有提供过期日期，则根据会员类型自动计算
        let expiry_date = providedExpiryDate;
        if (!expiry_date && membership_type && start_date) {
            const startDate = new Date(start_date);
            switch (membership_type) {
                case '月卡':
                    expiry_date = new Date(startDate.setMonth(startDate.getMonth() + 1));
                    break;
                case '季卡':
                    expiry_date = new Date(startDate.setMonth(startDate.getMonth() + 3));
                    break;
                case '年卡':
                    expiry_date = new Date(startDate.setFullYear(startDate.getFullYear() + 1));
                    break;
                default:
                    // 次卡类型不需要设置过期日期
                    break;
            }
        }
        
        // 合并计算出的过期日期（如果需要）
        if (!providedExpiryDate) {
            memberData.expiry_date = expiry_date;
        }
        
        const member = await Member.create(memberData);
        res.status(201).json(member);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 更新会员信息
router.put('/:id', async (req, res) => {
    try {
        const member = await Member.findByPk(req.params.id);
        if (!member) {
            return res.status(404).json({ error: 'Member not found' });
        }
        
        await member.update(req.body);
        res.json(member);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 删除会员
router.delete('/:id', async (req, res) => {
    try {
        const memberId = req.params.id;
        
        // 先删除相关的预约记录
        const Booking = require('../models/Booking'); // 延迟加载避免循环依赖
        await Booking.destroy({
            where: { member_id: memberId }
        });
        
        // 删除相关的用户账户
        const User = require('../models/User'); // 延迟加载避免循环依赖
        await User.destroy({
            where: { member_id: memberId }
        });
        
        // 最后删除会员
        const member = await Member.findByPk(memberId);
        if (!member) {
            return res.status(404).json({ error: 'Member not found' });
        }
        
        await member.destroy();
        res.json({ message: 'Member deleted successfully' });
    } catch (error) {
        console.error('Error deleting member:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;