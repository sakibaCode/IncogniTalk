const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  recipientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  senderHint: {
    type: String,
    required: true
  },
  promptUsed: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true,
    trim: true
  },
  traits: {
    type: [String],
    default: []
  },
  isSafe: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Message', MessageSchema);
