const express = require('express');
const router = express.Router();
const Quality = require('../models/Quality');
const { authMiddleware } = require('../middleware/auth');
const logger = require('../config/logger');

// Get all quality issues
router.get('/', authMiddleware, async (req, res) => {
  try {
    const filters = {};
    if (req.query.type) filters.type = req.query.type;
    if (req.query.status) filters.status = req.query.status;
    if (req.query.severity) filters.severity = req.query.severity;

    const issues = await Quality.find(filters)
      .populate('program')
      .populate('createdBy', 'firstName lastName')
      .populate('correctiveActions.owner', 'firstName lastName');

    res.json(issues);
  } catch (error) {
    logger.error('Get quality error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get quality issue by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const issue = await Quality.findById(req.params.id)
      .populate('program')
      .populate('createdBy')
      .populate('correctiveActions.owner');

    if (!issue) {
      return res.status(404).json({ error: 'Quality issue not found' });
    }

    res.json(issue);
  } catch (error) {
    logger.error('Get quality error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create quality issue
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { referenceId, type, severity, defectDescription, program } = req.body;

    const issue = new Quality({
      referenceId,
      type,
      severity: severity || 'Minor',
      defectDescription,
      program,
      createdBy: req.user.id,
      status: 'Open'
    });

    await issue.save();
    logger.info(`Quality issue created: ${referenceId} by ${req.user.id}`);

    res.status(201).json(issue);
  } catch (error) {
    logger.error('Create quality error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update quality issue
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const issue = await Quality.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!issue) {
      return res.status(404).json({ error: 'Quality issue not found' });
    }

    logger.info(`Quality issue updated: ${issue.referenceId} by ${req.user.id}`);
    res.json(issue);
  } catch (error) {
    logger.error('Update quality error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add corrective action
router.post('/:id/corrective-actions', authMiddleware, async (req, res) => {
  try {
    const { action, owner, targetDate } = req.body;

    const issue = await Quality.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          correctiveActions: {
            action,
            owner: owner || req.user.id,
            targetDate,
            status: 'Open'
          }
        }
      },
      { new: true }
    );

    logger.info(`Corrective action added to quality issue ${req.params.id}`);
    res.json(issue);
  } catch (error) {
    logger.error('Add corrective action error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
