const express = require('express');
const router = express.Router();
const SupplyChain = require('../models/SupplyChain');
const { authMiddleware } = require('../middleware/auth');
const logger = require('../config/logger');

// Get all supply chain records
router.get('/', authMiddleware, async (req, res) => {
  try {
    const filters = {};
    if (req.query.status) filters.status = req.query.status;
    if (req.query.supplier) filters['supplier.name'] = req.query.supplier;

    const records = await SupplyChain.find(filters)
      .populate('program');

    res.json(records);
  } catch (error) {
    logger.error('Get supply chain error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get PO by number
router.get('/:poNumber', authMiddleware, async (req, res) => {
  try {
    const po = await SupplyChain.findOne({ poNumber: req.params.poNumber })
      .populate('program');

    if (!po) {
      return res.status(404).json({ error: 'PO not found' });
    }

    res.json(po);
  } catch (error) {
    logger.error('Get PO error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create PO
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { poNumber, supplier, material, program } = req.body;

    const po = new SupplyChain({
      poNumber,
      supplier,
      material,
      program,
      status: 'Draft'
    });

    await po.save();
    logger.info(`PO created: ${poNumber} by ${req.user.id}`);

    res.status(201).json(po);
  } catch (error) {
    logger.error('Create PO error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update PO
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const po = await SupplyChain.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!po) {
      return res.status(404).json({ error: 'PO not found' });
    }

    logger.info(`PO updated: ${po.poNumber} by ${req.user.id}`);
    res.json(po);
  } catch (error) {
    logger.error('Update PO error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get inventory summary
router.get('/inventory/summary', authMiddleware, async (req, res) => {
  try {
    const inventory = await SupplyChain.aggregate([
      {
        $group: {
          _id: null,
          totalStock: { $sum: '$inventory.globalStock' },
          totalAllocated: { $sum: '$inventory.allocated' },
          totalAvailable: { $sum: '$inventory.available' }
        }
      }
    ]);

    res.json(inventory[0] || { totalStock: 0, totalAllocated: 0, totalAvailable: 0 });
  } catch (error) {
    logger.error('Inventory summary error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
