const express = require('express');
const router = express.Router();
const {
  handleChatMessage,
  getChatSuggestions
} = require('../controllers/chatController');

// POST /api/chat - Handle chat message
router.post('/', handleChatMessage);

// GET /api/chat/suggestions - Get chat suggestions
router.get('/suggestions', getChatSuggestions);

module.exports = router;