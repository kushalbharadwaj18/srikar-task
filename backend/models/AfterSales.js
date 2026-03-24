const mongoose = require('mongoose');

const afterSalesSchema = new mongoose.Schema({
  ticketNumber: {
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
    enum: ['RMA', 'Repair', 'Warranty', 'Spare Parts'],
    required: true
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
    default: 'Open'
  },
  customer: {
    name: String,
    contact: String,
    email: String
  },
  product: {
    serialNumber: String,
    partNumber: String,
    description: String
  },
  rma: {
    reasonCode: String,
    shippingLabel: String,
    trackingNumber: String,
    triageStatus: String,
    routingDecision: String
  },
  repair: {
    diagnostics: String,
    quotedCost: Number,
    approvalStatus: String,
    repairActions: String,
    finalTestResults: String,
    outboundTracking: String
  },
  warranty: {
    coverageVerified: Boolean,
    coverageDetails: String,
    claimApproved: Boolean,
    claimAmount: Number
  },
  spareParts: {
    partNumber: String,
    catalog: String,
    stock: Number,
    availability: String,
    deliveryTracking: String,
    crossReferences: [String]
  },
  eol: {
    eolNotice: Boolean,
    ltbProgram: String,
    longTermStorage: String,
    consignmentTracking: String,
    redesignCoordination: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  resolverAt: Date,
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('AfterSales', afterSalesSchema);
