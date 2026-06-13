const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Import routes
const gigRoutes = require('./routes/gigRoutes');
const freelancerRoutes = require('./routes/freelancerRoutes');
const chatRoutes = require('./routes/chatRoutes');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5175',
    'http://localhost:5176', // Alternative port
    'http://localhost:5173'  // Default Vite port
  ],
  credentials: true
}));

// API Routes
app.use('/api/gigs', gigRoutes);
app.use('/api/freelancers', freelancerRoutes);
app.use('/api/chat', chatRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'GigSense API is running!',
    timestamp: new Date().toISOString()
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to GigSense API',
    version: '1.0.0',
    endpoints: {
      gigs: '/api/gigs',
      freelancers: '/api/freelancers',
      chat: '/api/chat',
      health: '/api/health'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 GigSense server running on port ${PORT}`);
  console.log(`📊 API Documentation: http://localhost:${PORT}`);
  console.log(`🔗 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
  
  // Log available AI services
  if (process.env.OPENROUTER_API_KEY) {
    console.log('🤖 OpenRouter (Gemma) integration: ENABLED');
  } else if (process.env.OPENAI_API_KEY) {
    console.log('🤖 OpenAI integration: ENABLED');
  } else if (process.env.GEMINI_API_KEY) {
    console.log('🤖 Gemini AI integration: ENABLED');
  } else {
    console.log('🤖 AI integration: FALLBACK MODE (add OPENROUTER_API_KEY, OPENAI_API_KEY or GEMINI_API_KEY to .env)');
  }
});

module.exports = app;