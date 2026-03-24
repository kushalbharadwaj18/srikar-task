const express = require('express');
const router = express.Router();
const Program = require('../models/Program');
const Production = require('../models/Production');
const Quality = require('../models/Quality');
const AfterSales = require('../models/AfterSales');
const SupplyChain = require('../models/SupplyChain');
const { authMiddleware } = require('../middleware/auth');
const logger = require('../config/logger');

// Get executive dashboard
router.get('/executive-dashboard', authMiddleware, async (req, res) => {
  try {
    const programHealth = await Program.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const onTimeDelivery = await Program.aggregate([
      {
        $match: {
          'phases.production.completionDate': { $exists: true }
        }
      },
      {
        $group: {
          _id: null,
          onTimeCount: {
            $sum: {
              $cond: [{
                $lte: ['$phases.production.completionDate', '$phases.production.targetDate']
              }, 1, 0]
            }
          },
          totalCount: { $sum: 1 }
        }
      }
    ]);

    const qualityTrends = await Quality.aggregate([
      {
        $group: {
          _id: '$severity',
          count: { $sum: 1 }
        }
      }
    ]);

    const capacityUtilization = await Production.aggregate([
      {
        $group: {
          _id: null,
          totalPlanned: { $sum: '$plannedQty' },
          totalCompleted: { $sum: '$completedQty' }
        }
      },
      {
        $project: {
          utilizationRate: {
            $divide: ['$totalCompleted', '$totalPlanned']
          }
        }
      }
    ]);

    const serviceKPIs = await AfterSales.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          avgResolutionTime: {
            $avg: {
              $subtract: ['$updatedAt', '$createdAt']
            }
          }
        }
      }
    ]);

    res.json({
      programHealth,
      onTimeDelivery: onTimeDelivery[0] || {},
      qualityTrends,
      capacityUtilization: capacityUtilization[0] || {},
      serviceKPIs
    });
  } catch (error) {
    logger.error('Executive dashboard error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get program dashboard
router.get('/program/:programId', authMiddleware, async (req, res) => {
  try {
    const program = await Program.findById(req.params.programId);

    if (!program) {
      return res.status(404).json({ error: 'Program not found' });
    }

    const productions = await Production.find({ program: req.params.programId });
    const qualityIssues = await Quality.find({ program: req.params.programId });
    const supplyChain = await SupplyChain.find({ program: req.params.programId });

    const completedQty = productions.reduce((acc, p) => acc + p.completedQty, 0);
    const plannedQty = productions.reduce((acc, p) => acc + p.plannedQty, 0);

    res.json({
      program,
      production: {
        completedQty,
        plannedQty,
        yield: plannedQty > 0 ? (completedQty / plannedQty) * 100 : 0,
        totalRecords: productions.length
      },
      quality: {
        openIssues: qualityIssues.filter(q => q.status === 'Open').length,
        resolvedIssues: qualityIssues.filter(q => q.status === 'Resolved').length,
        criticalIssues: qualityIssues.filter(q => q.severity === 'Critical').length
      },
      supplyChain: {
        poCount: supplyChain.length,
        inTransit: supplyChain.filter(sc => sc.status === 'Released').length,
        completed: supplyChain.filter(sc => sc.status === 'Completed').length
      }
    });
  } catch (error) {
    logger.error('Program dashboard error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get quality analytics
router.get('/quality/analytics', authMiddleware, async (req, res) => {
  try {
    const defectModes = await Quality.aggregate([
      {
        $group: {
          _id: '$defectDescription',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    const severityTrends = await Quality.aggregate([
      {
        $group: {
          _id: '$severity',
          count: { $sum: 1 }
        }
      }
    ]);

    const yieldTrends = await Production.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          avgYield: {
            $avg: {
              $divide: ['$completedQty', '$plannedQty']
            }
          }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      defectModes,
      severityTrends,
      yieldTrends
    });
  } catch (error) {
    logger.error('Quality analytics error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
