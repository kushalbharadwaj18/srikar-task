const mongoose = require('mongoose');

const productionSchema = new mongoose.Schema({
  workOrderId: {
    type: String,
    required: true,
    unique: true
  },
  program: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Program',
    required: true
  },
  site: {
    type: String,
    required: true
  },
  line: String,
  shift: {
    type: String,
    enum: ['Shift-1', 'Shift-2', 'Shift-3']
  },
  plannedQty: Number,
  completedQty: {
    type: Number,
    default: 0
  },
  wipQty: {
    type: Number,
    default: 0
  },
  reworkQty: {
    type: Number,
    default: 0
  },
  scrapQty: {
    type: Number,
    default: 0
  },
  yield: Number,
  cycleTime: Number,
  throughput: Number,
  status: {
    type: String,
    enum: ['Not Started', 'In Progress', 'Hold', 'Completed', 'On Hold'],
    default: 'Not Started'
  },
  buildStages: [{
    stage: String,
    status: String,
    progress: Number,
    bottleneck: Boolean,
    completionDate: Date
  }],
  qualityIssues: [mongoose.Schema.Types.ObjectId],
  startDate: Date,
  targetDate: Date,
  completionDate: Date,
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Production', productionSchema);
