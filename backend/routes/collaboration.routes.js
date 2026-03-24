const express = require('express');
const router = express.Router();
const Collaboration = require('../models/Collaboration');
const Document = require('../models/Document');
const { authMiddleware } = require('../middleware/auth');
const logger = require('../config/logger');

// Get all collaboration items
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { programId, type } = req.query;
    const filters = {};

    if (programId) filters.program = programId;
    if (type) filters.type = type;

    const items = await Collaboration.find(filters)
      .populate('author', 'firstName lastName email')
      .populate('program')
      .populate('messages.author', 'firstName lastName')
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    logger.error('Get collaboration error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Search collaboration items
router.post('/search', authMiddleware, async (req, res) => {
  try {
    const { query } = req.body;

    const results = await Collaboration.find({
      $text: { $search: query }
    }).populate('author', 'firstName lastName');

    res.json(results);
  } catch (error) {
    logger.error('Search error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create collaboration item
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { program, type, title, content } = req.body;

    const item = new Collaboration({
      program,
      type: type || 'Thread',
      title,
      content,
      author: req.user.id,
      searchKeywords: title.split(' ')
    });

    await item.save();
    logger.info(`Collaboration item created: ${title} by ${req.user.id}`);

    res.status(201).json(item);
  } catch (error) {
    logger.error('Create collaboration error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add message to collaboration
router.post('/:id/messages', authMiddleware, async (req, res) => {
  try {
    const { content, attachments } = req.body;

    const item = await Collaboration.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          messages: {
            author: req.user.id,
            content,
            attachments: attachments || [],
            createdAt: new Date()
          }
        }
      },
      { new: true }
    ).populate('messages.author', 'firstName lastName');

    logger.info(`Message added to collaboration ${req.params.id}`);

    // Emit real-time update via socket.io
    const io = req.app.get('io');
    if (io) {
      io.to(`project-${item.program}`).emit('new-message', {
        collaborationId: req.params.id,
        message: item.messages[item.messages.length - 1]
      });
    }

    res.json(item);
  } catch (error) {
    logger.error('Add message error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get documents
router.get('/documents', authMiddleware, async (req, res) => {
  try {
    const documents = await Document.find()
      .populate('owner', 'firstName lastName')
      .sort({ createdAt: -1 });

    res.json(documents);
  } catch (error) {
    logger.error('Get documents error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create document
router.post('/documents', authMiddleware, async (req, res) => {
  try {
    const { name, type, program, fileUrl, fileSize, mimeType } = req.body;

    const document = new Document({
      name,
      type,
      program,
      fileUrl,
      fileSize,
      mimeType,
      owner: req.user.id
    });

    await document.save();
    logger.info(`Document created: ${name} by ${req.user.id}`);

    res.status(201).json(document);
  } catch (error) {
    logger.error('Create document error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
