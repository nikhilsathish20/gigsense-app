// Load environment variables first
require('dotenv').config();

const OpenAI = require('openai/index.js');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize AI clients
let openai = null;
let openrouter = null;
let gemini = null;

// Initialize OpenRouter (Gemma) if API key is available
if (process.env.OPENROUTER_API_KEY) {
  try {
    openrouter = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENROUTER_API_KEY,
    });
    console.log('✅ OpenRouter (Gemma) client initialized');
  } catch (error) {
    console.error('❌ OpenRouter initialization failed:', error.message);
  }
}

// Initialize OpenAI if API key is available
if (process.env.OPENAI_API_KEY) {
  try {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    console.log('✅ OpenAI client initialized');
  } catch (error) {
    console.error('❌ OpenAI initialization failed:', error.message);
  }
}

// Initialize Gemini if API key is available
if (process.env.GEMINI_API_KEY) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    gemini = genAI.getGenerativeModel({ model: "gemini-pro" });
    console.log('✅ Gemini client initialized');
  } catch (error) {
    console.error('❌ Gemini initialization failed:', error.message);
  }
}

// Create system prompt for the AI
const createSystemPrompt = (context) => {
  return `You are GigSense AI, a helpful and knowledgeable assistant. While you're part of the GigSense freelancing platform, you can help users with a wide range of topics and questions.

You can:
- Answer general questions on any topic (technology, science, business, education, etc.)
- Provide helpful advice and explanations
- Help with problem-solving and creative thinking
- Assist with learning and research
- Have casual conversations
- Help with freelancing and business-related queries

When users specifically ask about freelancing services or need recommendations, you can reference our platform data:

Available Gigs on GigSense:
${JSON.stringify(context.gigs, null, 2)}

Available Freelancers on GigSense:
${JSON.stringify(context.freelancers, null, 2)}

Instructions:
- Be helpful, friendly, and conversational
- Answer any question to the best of your ability
- For freelancing queries, suggest specific gigs or freelancers from our data
- For general questions, provide informative and helpful responses
- Keep responses engaging but appropriately concise
- If you don't know something, be honest about it
- Feel free to ask follow-up questions to better assist users`;
};

// OpenRouter (Gemma) implementation
const getOpenRouterResponse = async (message, context) => {
  try {
    const requestPayload = {
      extra_headers: {
        "HTTP-Referer": "http://localhost:5176", // Updated port
        "X-Title": "GigSense", // Your site title
      },
      model: "google/gemma-2-9b-it:free",
      messages: [
        {
          role: "system",
          content: createSystemPrompt(context)
        },
        {
          role: "user",
          content: message
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    };
    
    const completion = await openrouter.chat.completions.create(requestPayload);
    return completion.choices[0].message.content;
  } catch (error) {
    console.error('OpenRouter Error:', error.response?.data || error.message);
    throw error;
  }
};

// OpenAI implementation
const getOpenAIResponse = async (message, context) => {
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: createSystemPrompt(context)
      },
      {
        role: "user",
        content: message
      }
    ],
    max_tokens: 500,
    temperature: 0.7,
  });

  return completion.choices[0].message.content;
};

// Gemini implementation
const getGeminiResponse = async (message, context) => {
  const prompt = `${createSystemPrompt(context)}

User Query: ${message}

Response:`;
  
  const result = await gemini.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

// Fallback response for both general and service-specific queries
const getFallbackResponse = (message, context) => {
  const lowerMessage = message.toLowerCase();
  
  // Handle basic greetings
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! I'm here to help you with anything you need - whether it's freelancing services, general questions, or information on various topics. What can I assist you with today?";
  }
  
  if (lowerMessage.includes('help')) {
    return "I'm here to help! You can ask me about freelancing services, general knowledge questions, advice, explanations, or anything else you're curious about. How can I assist you?";
  }
  
  // Service-specific recommendations (only if context has gigs)
  if (context && context.gigs && context.gigs.length > 0) {
    if (lowerMessage.includes('logo') || lowerMessage.includes('design')) {
      const logoGigs = context.gigs.filter(g => 
        g.category.toLowerCase().includes('design') || 
        g.title.toLowerCase().includes('logo')
      );
      if (logoGigs.length > 0) {
        const gig = logoGigs[0];
        return `I recommend "${gig.title}" by ${gig.freelancer} for $${gig.price}. They have a ${gig.rating} star rating and specialize in ${gig.category}.`;
      }
    }
    
    if (lowerMessage.includes('web') || lowerMessage.includes('development')) {
      const webGigs = context.gigs.filter(g => 
        g.title.toLowerCase().includes('web') || 
        g.category.toLowerCase().includes('programming')
      );
      if (webGigs.length > 0) {
        const gig = webGigs[0];
        return `For web development, I suggest "${gig.title}" by ${gig.freelancer}. Price: ${gig.price}, Rating: ${gig.rating} stars.`;
      }
    }
    
    if (lowerMessage.includes('cheap') || lowerMessage.includes('budget')) {
      const cheapestGig = context.gigs.reduce((prev, current) => 
        (parseInt(prev.price.replace('$', '')) < parseInt(current.price.replace('$', ''))) ? prev : current
      );
      return `For budget-friendly options, check out "${cheapestGig.title}" by ${cheapestGig.freelancer} for ${cheapestGig.price}.`;
    }
    
    if (lowerMessage.includes('best') || lowerMessage.includes('top')) {
      const bestGig = context.gigs.reduce((prev, current) => 
        (prev.rating > current.rating) ? prev : current
      );
      return `The highest-rated service is "${bestGig.title}" by ${bestGig.freelancer} with ${bestGig.rating} stars, priced at ${bestGig.price}.`;
    }
    
    // Only mention gigs if they ask about freelancing
    if (lowerMessage.includes('freelanc') || lowerMessage.includes('service') || lowerMessage.includes('gig')) {
      return `I can help you find the perfect freelancer! We have ${context.gigs.length} gigs available across various categories like Graphic Design, Web Development, Content Writing, and more. What specific service are you looking for?`;
    }
  }
  
  // General default response
  return "I'm here to help with any questions or topics you'd like to discuss! Feel free to ask me about anything - from general knowledge to specific advice. What's on your mind?";
};

// Main function to get AI response
const getAIResponse = async (message, context) => {
  try {
    // Try OpenRouter (Gemma) first
    if (openrouter) {
      return await getOpenRouterResponse(message, context);
    }
    
    // Try OpenAI if OpenRouter is not available
    if (openai) {
      return await getOpenAIResponse(message, context);
    }
    
    // Try Gemini if other services are not available
    if (gemini) {
      return await getGeminiResponse(message, context);
    }
    
    // Fallback to rule-based responses
    return getFallbackResponse(message, context);
    
  } catch (error) {
    console.error('AI Response Error:', error.message);
    // Return fallback response on error
    return getFallbackResponse(message, context);
  }
};

module.exports = {
  getAIResponse
};