const express = require('express');
const { body, validationResult } = require('express-validator');
const Course = require('../models/Course');

const router = express.Router();

// 获取所有课程
router.get('/', async (req, res) => {
    try {
        const courses = await Course.findAll({
            where: req.query.status ? { status: req.query.status } : {},
        });
        res.json(courses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 根据ID获取课程
router.get('/:id', async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        res.json(course);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 创建新课程
router.post('/', [
    body('name').notEmpty().withMessage('Course name is required'),
    body('trainer_id').isInt().withMessage('Valid trainer ID is required'),
    body('schedule').isISO8601().withMessage('Valid schedule date is required')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const course = await Course.create(req.body);
        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 更新课程信息
router.put('/:id', async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        
        await course.update(req.body);
        res.json(course);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 删除课程
router.delete('/:id', async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        
        await course.destroy();
        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;