const mongoose = require('mongoose');

const programSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  code: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  status: {
    type: String,
    enum: ['Green', 'Yellow', 'Red'],
    default: 'Green'
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  sites: [String],
  phases: {
    rd: {
      status: String,
      startDate: Date,
      targetDate: Date,
      completionDate: Date
    },
    npi: {
      status: String,
      startDate: Date,
      targetDate: Date,
      completionDate: Date
    },
    production: {
      status: String,
      startDate: Date,
      targetDate: Date,
      completionDate: Date
    }
  },
  milestones: [{
    name: String,
    date: Date,
    status: String,
    owner: mongoose.Schema.Types.ObjectId,
    completionDate: Date
  }],
  teamMembers: [mongoose.Schema.Types.ObjectId],
  documents: [mongoose.Schema.Types.ObjectId],
  budget: Number,
  cost: Number,
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Program', programSchema);
