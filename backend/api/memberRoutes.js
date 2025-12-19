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
    body('phone').isMobilePhone('zh-CN').withMessage('Valid phone number is required'),
    body('membership_type').isIn(['月卡', '季卡', '年卡', '次卡']).withMessage('Invalid membership type')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const member = await Member.create(req.body);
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
        const member = await Member.findByPk(req.params.id);
        if (!member) {
            return res.status(404).json({ error: 'Member not found' });
        }
        
        await member.destroy();
        res.json({ message: 'Member deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;