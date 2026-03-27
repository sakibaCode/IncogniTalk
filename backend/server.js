require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

// Import Mongoose Models
const User = require('./models/User');
const Message = require('./models/Message');

const app = express();
app.use(cors());
app.use(express.json());

// Database Connection
// Connects to local MongoDB by default if no MONGODB_URI is provided
const DB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/incognitalk';
mongoose.connect(DB_URI)
  .then(() => console.log('Successfully connected to MongoDB Cluster.'))
  .catch((err) => console.error('Error connecting to MongoDB:', err));


// Anti-Spam / Rate Limiting: Max 5 messages per 24 hours per IP
const messageLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: 5,
  message: { error: 'You have reached the limit of 5 messages per day.' }
});

// Mock AI Moderation Filter
const filterContent = (text) => {
  const badWords = ['stupid', 'ugly', 'hate', 'dumb', 'loser'];
  const lowerText = text.toLowerCase();
  for (let word of badWords) {
    if (lowerText.includes(word)) {
      return { isSafe: false, reason: `Contains inappropriate language.` };
    }
  }
  return { isSafe: true };
};

// Create User (Auth placeholder)
app.post('/api/users', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username) return res.status(400).json({ error: 'Username required' });

    let user = await User.findOne({ username });
    if (!user) {
      user = await User.create({ username, password });
    }
    
    res.json({ id: user._id, username: user.username });
  } catch (error) {
    res.status(500).json({ error: 'Server error processing user' });
  }
});

// GET Profile Details
app.get('/api/users/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    res.json({ id: user._id, username: user.username });
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching user' });
  }
});

// POST Message (Rate limited!)
app.post('/api/messages', messageLimiter, async (req, res) => {
  try {
    const { recipientId, senderHint, promptUsed, content, traits } = req.body;
    
    // Moderation Check
    const modResult = filterContent(content);
    if (!modResult.isSafe) {
       return res.status(400).json({ error: modResult.reason, suggestion: "Try reframing your message to be more positive!" });
    }

    const newMessage = await Message.create({
      recipientId,
      senderHint,
      promptUsed,
      content,
      traits: traits || [],
      isSafe: modResult.isSafe
    });

    res.json({ success: true, messageId: newMessage._id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error saving message to database' });
  }
});

// GET Dashboard Insights
app.get('/api/users/:username/dashboard', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const messages = await Message.find({ recipientId: user._id }).sort({ createdAt: -1 });
    
    let totalTraits = [];
    messages.forEach(m => {
      totalTraits = totalTraits.concat(m.traits);
    });

    const traitCounts = totalTraits.reduce((acc, trait) => {
      acc[trait] = (acc[trait] || 0) + 1;
      return acc;
    }, {});

    res.json({
      totalMessages: messages.length,
      traits: traitCounts,
      positivityScore: messages.length > 0 ? 98 : 0, // Mock score
      messages: messages.map(m => ({
        id: m._id,
        sender_hint: m.senderHint,
        prompt_used: m.promptUsed,
        content: m.content,
        traits: JSON.stringify(m.traits), // To match front end requirements
        created_at: m.createdAt
      }))
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching insights' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Production Backend running on port ${PORT}`));
