const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['BOM', 'Drawing', 'Specification', 'ECO', 'Test Result', 'Certificate', 'Audit Report', 'Other'],
    required: true
  },
  program: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Program'
  },
  fileUrl: {
    type: String,
    required: true
  },
  fileSize: Number,
  mimeType: String,
  version: {
    type: Number,
    default: 1
  },
  revisionHistory: [{
    version: Number,
    fileUrl: String,
    uploadedBy: mongoose.Schema.Types.ObjectId,
    uploadedAt: Date,
    changeNotes: String
  }],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  viewersList: [mongoose.Schema.Types.ObjectId],
  approvalStatus: {
    type: String,
    enum: ['Draft', 'Pending', 'Approved', 'Rejected'],
    default: 'Draft'
  },
  approverComments: String,
  metadata: {
    author: String,
    createdDate: Date,
    department: String,
    category: String,
    keywords: [String]
  },
  isSearchable: {
    type: Boolean,
    default: true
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

documentSchema.index({ name: 'text', 'metadata.keywords': 'text' });

module.exports = mongoose.model('Document', documentSchema);
