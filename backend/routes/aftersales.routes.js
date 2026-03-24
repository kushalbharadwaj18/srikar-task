const express = require('express');
const router = express.Router();
const AfterSales = require('../models/AfterSales');
const { authMiddleware } = require('../middleware/auth');
const logger = require('../config/logger');

// Get all tickets
router.get('/', authMiddleware, async (req, res) => {
  try {
    const filters = {};
    if (req.query.type) filters.type = req.query.type;
    if (req.query.status) filters.status = req.query.status;

    const tickets = await AfterSales.find(filters)
      .populate('program');

    res.json(tickets);
  } catch (error) {
    logger.error('Get after-sales error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get ticket by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const ticket = await AfterSales.findById(req.params.id)
      .populate('program');

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    res.json(ticket);
  } catch (error) {
    logger.error('Get ticket error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create ticket
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { ticketNumber, type, customer, product, program } = req.body;

    const ticket = new AfterSales({
      ticketNumber,
      type,
      customer,
      product,
      program,
      status: 'Open'
    });

    await ticket.save();
    logger.info(`After-sales ticket created: ${ticketNumber} by ${req.user.id}`);

    res.status(201).json(ticket);
  } catch (error) {
    logger.error('Create ticket error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update ticket
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const ticket = await AfterSales.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    logger.info(`Ticket updated: ${ticket.ticketNumber} by ${req.user.id}`);
    res.json(ticket);
  } catch (error) {
    logger.error('Update ticket error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get RMA summary
router.get('/rma/summary', authMiddleware, async (req, res) => {
  try {
    const summary = await AfterSales.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.json(summary);
  } catch (error) {
    logger.error('RMA summary error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
