const gigs = require('../data/gigs');
const freelancers = require('../data/freelancers');

// AI Client utility (will support both OpenAI and Gemini)
const { getAIResponse } = require('../utils/aiClient');

const handleChatMessage = async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }
    
    // Create context from our data for AI
    const context = {
      gigs: gigs.map(g => ({
        id: g.id,
        title: g.title,
        category: g.category,
        price: g.price,
        rating: g.rating,
        freelancer: g.freelancer,
        tags: g.tags
      })),
      freelancers: freelancers.map(f => ({
        id: f.id,
        name: f.name,
        title: f.title,
        skills: f.skills,
        hourlyRate: f.hourlyRate,
        rating: f.rating,
        location: f.location
      }))
    };
    
    // Get AI response
    const aiResponse = await getAIResponse(message, context);
    
    const responseData = {
      success: true,
      data: {
        message: aiResponse,
        timestamp: new Date().toISOString()
      },
      message: 'Chat response generated successfully'
    };
    
    res.json(responseData);
    
  } catch (error) {
    console.error('Chat error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error processing chat message',
      error: error.message
    });
  }
};

// Get chat suggestions based on user intent
const getChatSuggestions = (req, res) => {
  try {
    const suggestions = [
      "Find me a logo designer under $100",
      "Who is the best web developer available?",
      "Show me freelancers for mobile app development",
      "What are the most popular gig categories?",
      "Recommend a freelancer for content writing",
      "Find video editing services with high ratings",
      "I need help with digital marketing",
      "Show me data science experts"
    ];
    
    res.json({
      success: true,
      data: suggestions,
      message: 'Chat suggestions retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving chat suggestions',
      error: error.message
    });
  }
};

module.exports = {
  handleChatMessage,
  getChatSuggestions
};