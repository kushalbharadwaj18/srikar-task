const mongoose = require('mongoose');

const supplyChanSchema = new mongoose.Schema({
  poNumber: {
    type: String,
    required: true,
    unique: true
  },
  program: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Program'
  },
  supplier: {
    name: String,
    code: String,
    contact: String,
    scorecard: {
      quality: Number,
      delivery: Number,
      responsiveness: Number,
      overall: Number
    }
  },
  material: {
    name: String,
    partNumber: String,
    description: String,
    quantity: Number,
    unit: String,
    unitPrice: Number
  },
  status: {
    type: String,
    enum: ['Draft', 'Approved', 'Released', 'Partial Receipt', 'Completed', 'Cancelled'],
    default: 'Draft'
  },
  orderDate: Date,
  leadTime: Number,
  expectedDelivery: Date,
  actualDelivery: Date,
  inventory: {
    globalStock: Number,
    allocated: Number,
    available: Number,
    consignmentQty: Number,
    minThreshold: Number,
    maxThreshold: Number,
    location: String,
    bin: String
  },
  shipment: {
    trackingNumber: String,
    carrier: String,
    currentStatus: String,
    estimatedDelivery: Date,
    customsMilestones: [String],
    exceptions: [String]
  },
  forecast: {
    customerForecast: Number,
    mrpOutput: Number,
    capacityCommitment: Number,
    accuracy: Number
  },
  obsolescence: {
    status: {
      type: String,
      enum: ['Active', 'NRND', 'EOL'],
      default: 'Active'
    },
    eolDate: Date,
    alternates: [String],
    ltbPlanned: Boolean,
    redesignTracking: String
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

module.exports = mongoose.model('SupplyChain', supplyChanSchema);
