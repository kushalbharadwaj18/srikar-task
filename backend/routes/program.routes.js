const express = require('express');
const router = express.Router();
const Program = require('../models/Program');
const { authMiddleware } = require('../middleware/auth');
const logger = require('../config/logger');

// Get all programs for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    let query = {};
    
    // Filter by user role
    if (req.user.role === 'customer') {
      query.customer = req.user.id;
    }

    const programs = await Program.find(query)
      .populate('customer', 'firstName lastName email')
      .populate('owner', 'firstName lastName')
      .populate('teamMembers', 'firstName lastName email');

    res.json(programs);
  } catch (error) {
    logger.error('Get programs error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get program by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const program = await Program.findById(req.params.id)
      .populate('customer')
      .populate('owner')
      .populate('teamMembers')
      .populate('documents');

    if (!program) {
      return res.status(404).json({ error: 'Program not found' });
    }

    res.json(program);
  } catch (error) {
    logger.error('Get program error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create program
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, code, description, customer, sites } = req.body;

    const program = new Program({
      name,
      code,
      description,
      customer: customer || req.user.id,
      owner: req.user.id,
      sites: sites || [],
      status: 'Green'
    });

    await program.save();
    logger.info(`Program created: ${code} by ${req.user.id}`);

    res.status(201).json(program);
  } catch (error) {
    logger.error('Create program error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update program
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const program = await Program.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!program) {
      return res.status(404).json({ error: 'Program not found' });
    }

    logger.info(`Program updated: ${program.code} by ${req.user.id}`);
    res.json(program);
  } catch (error) {
    logger.error('Update program error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add milestone
router.post('/:id/milestones', authMiddleware, async (req, res) => {
  try {
    const { name, date, owner } = req.body;

    const program = await Program.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          milestones: {
            name,
            date,
            owner: owner || req.user.id,
            status: 'Planned'
          }
        }
      },
      { new: true }
    );

    logger.info(`Milestone added to program ${req.params.id} by ${req.user.id}`);
    res.json(program);
  } catch (error) {
    logger.error('Add milestone error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add team member
router.post('/:id/team', authMiddleware, async (req, res) => {
  try {
    const { memberId } = req.body;

    const program = await Program.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { teamMembers: memberId } },
      { new: true }
    ).populate('teamMembers');

    logger.info(`Team member added to program ${req.params.id}`);
    res.json(program);
  } catch (error) {
    logger.error('Add team member error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
