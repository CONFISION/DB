const express = require('express');
const { body, validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Member = require('../models/Member');

const router = express.Router();

// 获取所有预约
router.get('/', async (req, res) => {
    try {
        const Course = require('../models/Course');
        const Trainer = require('../models/Trainer');
        const Member = require('../models/Member');
        const bookings = await Booking.findAll({
            include: [
                {
                    model: Course,
                    as: 'course',
                    include: [
                        {
                            model: Trainer,
                            as: 'trainer'
                        }
                    ]
                },
                {
                    model: Member,
                    as: 'member'
                }
            ]
        });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 根据ID获取预约
router.get('/:id', async (req, res) => {
    try {
        const Course = require('../models/Course');
        const Trainer = require('../models/Trainer');
        const Member = require('../models/Member');
        const booking = await Booking.findByPk(req.params.id, {
            include: [
                {
                    model: Course,
                    as: 'course',
                    include: [
                        {
                            model: Trainer,
                            as: 'trainer'
                        }
                    ]
                },
                {
                    model: Member,
                    as: 'member'
                }
            ]
        });
        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }
        res.json(booking);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 创建新预约
router.post('/', [
    body('member_id').isInt().withMessage('Valid member ID is required'),
    body('course_id').isInt().withMessage('Valid course ID is required')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        // 检查是否已存在相同预约
        const existingBooking = await Booking.findOne({
            where: {
                member_id: req.body.member_id,
                course_id: req.body.course_id
            }
        });
        
        if (existingBooking) {
            return res.status(400).json({ error: 'Member already booked this course' });
        }

        const booking = await Booking.create(req.body);
        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 更新预约状态
router.put('/:id', async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);
        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        // 如果状态更新为已签到，且会员是次卡用户，则减少次数
        if (req.body.status === 'checked_in' && booking.status !== 'checked_in') {
            const member = await Member.findByPk(booking.member_id);
            if (member && member.membership_type === '次卡' && member.remaining_sessions > 0) {
                // 减少剩余次数
                await member.update({ remaining_sessions: member.remaining_sessions - 1 });
            }
        }
        
        await booking.update(req.body);
        res.json(booking);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 删除预约
router.delete('/:id', async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);
        if (!booking) {
            return res.status(404).json({ error: 'Booking not found' });
        }
        
        await booking.destroy();
        res.json({ message: 'Booking deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;