const express = require('express');
const router = express.Router();
const Production = require('../models/Production');
const { authMiddleware } = require('../middleware/auth');
const logger = require('../config/logger');

// Get all production records
router.get('/', authMiddleware, async (req, res) => {
  try {
    const productions = await Production.find()
      .populate('program')
      .populate('qualityIssues');

    res.json(productions);
  } catch (error) {
    logger.error('Get production error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get production by work order ID
router.get('/:workOrderId', authMiddleware, async (req, res) => {
  try {
    const production = await Production.findOne({ workOrderId: req.params.workOrderId })
      .populate('program')
      .populate('qualityIssues');

    if (!production) {
      return res.status(404).json({ error: 'Production record not found' });
    }

    res.json(production);
  } catch (error) {
    logger.error('Get production error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create production record
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { workOrderId, program, site, line, plannedQty } = req.body;

    const production = new Production({
      workOrderId,
      program,
      site,
      line,
      plannedQty,
      status: 'Not Started'
    });

    await production.save();
    logger.info(`Production record created: ${workOrderId}`);

    res.status(201).json(production);
  } catch (error) {
    logger.error('Create production error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update production record
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const production = await Production.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!production) {
      return res.status(404).json({ error: 'Production record not found' });
    }

    logger.info(`Production record updated: ${production.workOrderId}`);
    res.json(production);
  } catch (error) {
    logger.error('Update production error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get production dashboard
router.get('/dashboard/summary', authMiddleware, async (req, res) => {
  try {
    const totalPlanned = await Production.aggregate([
      { $group: { _id: null, total: { $sum: '$plannedQty' } } }
    ]);

    const totalCompleted = await Production.aggregate([
      { $group: { _id: null, total: { $sum: '$completedQty' } } }
    ]);

    const statusBreakdown = await Production.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.json({
      totalPlanned: totalPlanned[0]?.total || 0,
      totalCompleted: totalCompleted[0]?.total || 0,
      statusBreakdown
    });
  } catch (error) {
    logger.error('Dashboard error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
