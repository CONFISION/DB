const express = require('express');
const { body, validationResult } = require('express-validator');
const Trainer = require('../models/Trainer');

const router = express.Router();

// 获取所有教练
router.get('/', async (req, res) => {
    try {
        const trainers = await Trainer.findAll();
        res.json(trainers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 根据ID获取教练
router.get('/:id', async (req, res) => {
    try {
        const trainer = await Trainer.findByPk(req.params.id);
        if (!trainer) {
            return res.status(404).json({ error: 'Trainer not found' });
        }
        res.json(trainer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 创建新教练
router.post('/', [
    body('name').notEmpty().withMessage('Name is required'),
    body('phone').isMobilePhone('zh-CN').withMessage('Valid phone number is required'),
    body('hire_date').optional().isDate().withMessage('Hire date must be a valid date'),
    body('hourly_rate').optional().isFloat({min: 0}).withMessage('Hourly rate must be a valid decimal number'),
    body('status').optional().isIn(['在职', '离职']).withMessage('Status must be either 在职 or 离职')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const trainer = await Trainer.create(req.body);
        res.status(201).json(trainer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 更新教练信息
router.put('/:id', [
    body('hire_date').optional().isDate().withMessage('Hire date must be a valid date'),
    body('hourly_rate').optional().isFloat({min: 0}).withMessage('Hourly rate must be a valid decimal number'),
    body('status').optional().isIn(['在职', '离职']).withMessage('Status must be either 在职 or 离职')
], async (req, res) => {
    try {
        const trainer = await Trainer.findByPk(req.params.id);
        if (!trainer) {
            return res.status(404).json({ error: 'Trainer not found' });
        }
        
        await trainer.update(req.body);
        res.json(trainer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 删除教练
router.delete('/:id', async (req, res) => {
    try {
        const trainer = await Trainer.findByPk(req.params.id);
        if (!trainer) {
            return res.status(404).json({ error: 'Trainer not found' });
        }
        
        await trainer.destroy();
        res.json({ message: 'Trainer deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;