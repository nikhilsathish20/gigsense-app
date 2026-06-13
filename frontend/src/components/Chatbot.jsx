import React, { useState, useEffect, useRef } from 'react';
import { chatAPI } from '../services/api';
import '../styles/Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(true);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Initialize chatbot with welcome message and check connection
  useEffect(() => {
    const welcomeMessage = {
      id: 1,
      text: "👋 Hi! I'm your GigSense AI assistant powered by Gemma. I can help you with:\n\n• Finding perfect freelancers and gigs\n• Answering general questions on any topic\n• Providing advice and explanations\n• Problem-solving and creative thinking\n• And much more!\n\nWhat would you like to know today?",
      isBot: true,
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
    
    // Load suggestions and check connection
    loadSuggestions();
    checkConnection();
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [inputMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const checkConnection = async () => {
    try {
      // Try to ping the API
      await chatAPI.getSuggestions();
      setIsConnected(true);
      setError(null);
    } catch {
      setIsConnected(false);
      setError('Connection to AI service failed');
    }
  };

  const loadSuggestions = async () => {
    try {
      const response = await chatAPI.getSuggestions();
      console.log('Suggestions response:', response); // Debug log
      setSuggestions(response.data || response || []);
    } catch (error) {
      console.error('Failed to load suggestions:', error);
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const sendMessage = async (messageText = inputMessage) => {
    if (!messageText.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: messageText,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    setError(null);

    try {
      const response = await chatAPI.sendMessage(messageText);
      
      console.log('Chat API Response:', response); // Debug log
      
      // Handle the response - axios interceptor returns response.data directly
      let responseText = "Sorry, I couldn't process that request.";
      
      if (response) {
        // Try different response structures
        responseText = response.data?.message || 
                      response.message || 
                      response.data?.data?.message ||
                      response.data ||
                      responseText;
      }
      
      const botMessage = {
        id: Date.now() + 1,
        text: responseText,
        isBot: true,
        timestamp: new Date(),
        hasActions: false // For future action buttons
      };

      setMessages(prev => [...prev, botMessage]);
      setIsConnected(true);
    } catch (error) {
      console.error('Chat error details:', error);
      
      let errorText = "I'm having trouble connecting right now. Please try again in a moment.";
      
      if (error.message.includes('Network Error') || error.message.includes('Failed to fetch')) {
        errorText = "🔌 Network connection issue. Please check your internet and try again.";
        setIsConnected(false);
      } else if (error.message.includes('500')) {
        errorText = "🤖 AI service is temporarily unavailable. I'll try again shortly.";
      } else if (error.message.includes('429')) {
        errorText = "⏱️ Too many requests. Please wait a moment before trying again.";
      }
      
      const errorMessage = {
        id: Date.now() + 1,
        text: errorText,
        isBot: true,
        timestamp: new Date(),
        isError: true
      };
      
      setMessages(prev => [...prev, errorMessage]);
      setError(error.message);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    sendMessage(suggestion);
  };

  const testConnection = async () => {
    try {
      console.log('Testing connection to API...');
      const response = await chatAPI.sendMessage('Hello');
      console.log('Test response:', response);
      alert('Connection successful! Response: ' + JSON.stringify(response, null, 2));
    } catch (error) {
      console.error('Test failed:', error);
      alert('Connection failed: ' + error.message);
    }
  };

  const copyMessage = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy message:', err);
    }
  };

  const clearChat = () => {
    const welcomeMessage = {
      id: 1,
      text: "👋 Hi! I'm your GigSense AI assistant powered by Gemma. I can help you with:\n\n• Finding perfect freelancers and gigs\n• Answering general questions on any topic\n• Providing advice and explanations\n• Problem-solving and creative thinking\n• And much more!\n\nWhat would you like to know today?",
      isBot: true,
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
    setError(null);
  };

  const retryLastMessage = () => {
    const lastUserMessage = [...messages].reverse().find(msg => !msg.isBot);
    if (lastUserMessage) {
      sendMessage(lastUserMessage.text);
    }
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const formatMessage = (text) => {
    // Enhanced formatting for better readability
    return text.split('\n').map((line, index) => {
      // Handle bullet points (•, -, *)
      if (line.trim().startsWith('•') || line.trim().startsWith('-') || line.trim().startsWith('*')) {
        return (
          <div key={index} className="bullet-point">
            {parseInlineFormatting(line)}
          </div>
        );
      }
      
      // Handle numbered lists
      if (/^\d+\./.test(line.trim())) {
        return (
          <div key={index} className="numbered-item">
            {parseInlineFormatting(line)}
          </div>
        );
      }
      
      return (
        <span key={index}>
          {parseInlineFormatting(line)}
          {index < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  // Helper function to parse inline formatting like **bold**
  const parseInlineFormatting = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    
    return parts.map((part, index) => {
      // Check if this part is bold text
      if (part.startsWith('**') && part.endsWith('**')) {
        const boldText = part.slice(2, -2); // Remove ** from both ends
        return <strong key={index}>{boldText}</strong>;
      }
      return part;
    });
  };

  return (
    <div className={`chatbot ${isDarkTheme ? 'dark-theme' : ''}`}>
      {/* Chat Toggle Button */}
      <button 
        className={`chat-toggle ${isOpen ? 'open' : ''}`}
        onClick={toggleChat}
        aria-label="Toggle AI Assistant"
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        )}
        
        {/* Notification dot for first-time users */}
        {!isOpen && messages.length === 1 && (
          <div className="notification-dot"></div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          {/* Chat Header */}
          <div className="chat-header">
            <div className="chat-title">
              <div className="bot-avatar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V7C1.89 7 1 7.89 1 9V11C1 12.11 1.89 13 3 13H5V21C5 22.11 5.89 23 7 23H17C18.11 23 19 22.11 19 21V13H21C22.11 13 23 12.11 23 11V9C23 7.89 22.11 7 21 7Z"/>
                </svg>
              </div>
              <div>
                <h3>GigSense AI</h3>
                <span className={`status ${isConnected ? 'online' : 'offline'}`}>
                  {isConnected ? 'Online' : 'Offline'}
                  {isTyping && ' • Typing...'}
                </span>
              </div>
            </div>
            <div className="chat-controls">
              <button 
                className="control-btn test-btn" 
                onClick={testConnection}
                title="Test API connection"
                aria-label="Test API connection"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="1"/>
                  <path d="M20.2,20.2c2.04-2.03,2.04-5.37,0-7.4L18.9,11.5c-1.33-1.33-3.47-1.33-4.8,0L12.8,12.8c-0.78,0.78-0.78,2.05,0,2.83L14.1,16.9c1.33,1.33,1.33,3.47,0,4.8L12.8,20.4c-0.78,0.78-2.05,0.78-2.83,0L8.7,19.1c-1.33-1.33-3.47-1.33-4.8,0L2.6,20.4c-2.04,2.03-2.04,5.37,0,7.4"/>
                </svg>
              </button>
              <button 
                className="control-btn" 
                onClick={clearChat}
                title="Clear chat"
                aria-label="Clear chat"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14zM10 11v6M14 11v6"/>
                </svg>
              </button>
              {error && (
                <button 
                  className="control-btn retry-btn" 
                  onClick={retryLastMessage}
                  title="Retry last message"
                  aria-label="Retry last message"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="23,4 23,10 17,10"/>
                    <polyline points="1,20 1,14 7,14"/>
                    <path d="M20.49,9A9,9,0,0,0,5.64,5.64L1,10m22,4A9,9,0,0,1,18.36,18.36L23,14"/>
                  </svg>
                </button>
              )}
              <button 
                className="control-btn theme-toggle" 
                onClick={toggleTheme}
                title={`Switch to ${isDarkTheme ? 'light' : 'dark'} mode`}
                aria-label={`Switch to ${isDarkTheme ? 'light' : 'dark'} mode`}
              >
                {isDarkTheme ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5"/>
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                )}
              </button>
              <button className="minimize-btn" onClick={toggleChat}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6,9 12,15 18,9"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="chat-messages">
            {messages.map(message => (
              <div 
                key={message.id} 
                className={`message ${message.isBot ? 'bot' : 'user'} ${message.isError ? 'error' : ''}`}
              >
                {message.isBot && (
                  <div className="message-avatar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V7C1.89 7 1 7.89 1 9V11C1 12.11 1.89 13 3 13H5V21C5 22.11 5.89 23 7 23H17C18.11 23 19 22.11 19 21V13H21C22.11 13 23 12.11 23 11V9C23 7.89 22.11 7 21 7Z"/>
                    </svg>
                  </div>
                )}
                <div className="message-content">
                  <div className="message-text">
                    {formatMessage(message.text)}
                  </div>
                  <div className="message-actions">
                    <div className="message-time">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    {message.isBot && (
                      <button 
                        className="action-btn copy-btn"
                        onClick={() => copyMessage(message.text)}
                        title="Copy message"
                        aria-label="Copy message"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="message bot typing">
                <div className="message-avatar">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V7C1.89 7 1 7.89 1 9V11C1 12.11 1.89 13 3 13H5V21C5 22.11 5.89 23 7 23H17C18.11 23 19 22.11 19 21V13H21C22.11 13 23 12.11 23 11V9C23 7.89 22.11 7 21 7Z"/>
                  </svg>
                </div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {messages.length === 1 && suggestions.length > 0 && (
            <div className="quick-suggestions">
              <p>Try asking:</p>
              <div className="suggestions-list">
                {suggestions.slice(0, 3).map((suggestion, index) => (
                  <button
                    key={index}
                    className="suggestion-btn"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Input */}
          <div className="chat-input">
            <div className="input-container">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about freelancers and gigs..."
                rows={1}
                disabled={isTyping}
              />
              <button 
                onClick={() => sendMessage()}
                disabled={!inputMessage.trim() || isTyping}
                className="send-btn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22,2 15,22 11,13 2,9 22,2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;