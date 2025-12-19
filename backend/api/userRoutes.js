const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Member = require('../models/Member');

const router = express.Router();

// 用户登录
router.post('/login', [
    body('username').notEmpty().withMessage('用户名不能为空'),
    body('password').notEmpty().withMessage('密码不能为空')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { username, password } = req.body;
        const user = await User.findOne({ where: { username } });

        if (!user) {
            return res.status(401).json({ error: '用户名或密码错误' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: '用户名或密码错误' });
        }

        // 生成JWT token
        const payload = {
            user: {
                id: user.id,
                role: user.role,
                member_id: user.member_id
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET || 'fitness_management_secret_key',
            { expiresIn: '24h' },
            (err, token) => {
                if (err) throw err;
                res.json({ 
                    token,
                    user: {
                        id: user.id,
                        username: user.username,
                        role: user.role,
                        member_id: user.member_id
                    }
                });
            }
        );
    } catch (error) {
        console.error('登录错误:', error);
        res.status(500).json({ error: error.message });
    }
});

// 获取当前用户信息
router.get('/me', async (req, res) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ error: '访问被拒绝，没有token' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fitness_management_secret_key');
        const user = await User.findByPk(decoded.user.id);
        if (!user) {
            return res.status(404).json({ error: '用户不存在' });
        }

        res.json({
            id: user.id,
            username: user.username,
            role: user.role,
            member_id: user.member_id
        });
    } catch (error) {
        console.error('获取用户信息错误:', error);
        res.status(500).json({ error: error.message });
    }
});

// 创建新用户 - 仅管理员或所有者可访问
router.post('/', [
    body('username').notEmpty().withMessage('用户名不能为空'),
    body('password').isLength({ min: 6 }).withMessage('密码至少6位'),
    body('role').isIn(['普通用户', '管理员', '所有者']).withMessage('角色必须是 普通用户、管理员 或 所有者')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { username, password, role, member_id } = req.body;
        const existingUser = await User.findOne({ where: { username } });

        if (existingUser) {
            return res.status(400).json({ error: '用户名已存在' });
        }

        // 加密密码
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({
            username,
            password: hashedPassword,
            role,
            member_id: member_id || null
        });

        res.status(201).json({
            id: newUser.id,
            username: newUser.username,
            role: newUser.role,
            member_id: newUser.member_id
        });
    } catch (error) {
        console.error('创建用户错误:', error);
        res.status(500).json({ error: error.message });
    }
});

// 获取所有用户 - 仅管理员或所有者可访问
router.get('/', async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'username', 'role', 'member_id', 'created_at']
        });
        res.json(users);
    } catch (error) {
        console.error('获取用户列表错误:', error);
        res.status(500).json({ error: error.message });
    }
});

// 更新用户 - 仅管理员或所有者可访问
router.put('/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ error: '用户不存在' });
        }

        // 如果更新密码，需要加密新密码
        if (req.body.password) {
            const salt = await bcrypt.genSalt(10);
            req.body.password = await bcrypt.hash(req.body.password, salt);
        }

        await user.update(req.body);
        res.json(user);
    } catch (error) {
        console.error('更新用户错误:', error);
        res.status(500).json({ error: error.message });
    }
});

// 删除用户 - 仅所有者可访问
router.delete('/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ error: '用户不存在' });
        }

        await user.destroy();
        res.json({ message: '用户删除成功' });
    } catch (error) {
        console.error('删除用户错误:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;