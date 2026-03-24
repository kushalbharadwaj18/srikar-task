const mongoose = require('mongoose');

const qualitySchema = new mongoose.Schema({
  referenceId: {
    type: String,
    required: true,
    unique: true
  },
  program: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Program'
  },
  type: {
    type: String,
    enum: ['NCR', 'CAPA', 'AOI', 'Inspection', 'Test'],
    required: true
  },
  severity: {
    type: String,
    enum: ['Critical', 'Major', 'Minor'],
    default: 'Minor'
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
    default: 'Open'
  },
  defectDescription: {
    type: String,
    required: true
  },
  rootCauseAnalysis: {
    method: String,
    findings: String,
    completionDate: Date
  },
  containment: {
    action: String,
    implementationDate: Date,
    verification: String
  },
  correctiveActions: [{
    action: String,
    owner: mongoose.Schema.Types.ObjectId,
    targetDate: Date,
    completionDate: Date,
    status: String
  }],
  parentNCR: mongoose.Schema.Types.ObjectId,
  relatedDocuments: [mongoose.Schema.Types.ObjectId],
  evidence: [String],
  createdBy: mongoose.Schema.Types.ObjectId,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Quality', qualitySchema);
