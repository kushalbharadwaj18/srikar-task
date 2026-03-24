const mongoose = require('mongoose');

const collaborationSchema = new mongoose.Schema({
  program: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Program',
    required: true
  },
  type: {
    type: String,
    enum: ['Thread', 'Document', 'Announcement'],
    default: 'Thread'
  },
  title: {
    type: String,
    required: true
  },
  content: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  messages: [{
    author: mongoose.Schema.Types.ObjectId,
    content: String,
    attachments: [String],
    createdAt: Date,
    updatedAt: Date
  }],
  document: {
    fileName: String,
    fileUrl: String,
    fileType: String,
    version: Number,
    baselineApproved: Boolean,
    changeNotifications: [{
      field: String,
      oldValue: String,
      newValue: String,
      changedBy: mongoose.Schema.Types.ObjectId,
      changedAt: Date
    }],
    markups: [{
      coordinates: Object,
      comment: String,
      author: mongoose.Schema.Types.ObjectId,
      status: String
    }]
  },
  attachments: [{
    name: String,
    url: String,
    uploadedBy: mongoose.Schema.Types.ObjectId,
    uploadedAt: Date
  }],
  searchKeywords: [String],
  viewers: [mongoose.Schema.Types.ObjectId],
  archived: {
    type: Boolean,
    default: false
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

// Add text index for search
collaborationSchema.index({ title: 'text', content: 'text', 'messages.content': 'text' });

module.exports = mongoose.model('Collaboration', collaborationSchema);
