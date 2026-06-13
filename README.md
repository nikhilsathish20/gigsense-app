# GigSense - Freelance Marketplace with AI Assistant

A modern full-stack freelance marketplace application featuring an intelligent AI chatbot assistant powered by OpenRouter/Gemma AI. Built with React and Node.js, GigSense connects clients with talented freelancers across various categories.

## 🚀 Features

### Core Functionality
- **Freelancer Marketplace**: Browse and discover freelancers across multiple categories
- **Gig Listings**: Detailed service listings with ratings, pricing, and portfolios
- **AI-Powered Chatbot**: Intelligent assistant using Gemma 2-9B model via OpenRouter API
- **Responsive Design**: Modern, mobile-first UI with light/dark theme support
- **Real-time Chat**: Interactive chatbot with ChatGPT-like interface

### AI Integration
- **OpenRouter API**: Primary AI service with Gemma 2-9B model
- **Google Gemini Fallback**: Backup AI service for reliability
- **Smart Responses**: Context-aware responses for freelancing queries
- **Markdown Support**: Bold text formatting and bullet point rendering

### UI/UX Features
- **Modern Design**: ChatGPT-inspired interface with gradients and animations
- **Custom Typography**: Maiandra GD font family for enhanced readability
- **Theme System**: Light/dark mode with automatic preference saving
- **Smooth Animations**: Typing indicators and message transitions
- **Responsive Layout**: Optimized for desktop and mobile devices

## 🛠 Technology Stack

### Frontend
- **React 19.1.1** - Modern UI library with hooks
- **Vite 7.1.2** - Fast build tool and development server
- **React Router DOM 7.9.1** - Client-side routing
- **Axios 1.12.2** - HTTP client for API requests
- **Custom CSS** - Modern styling with CSS Grid/Flexbox

### Backend
- **Node.js** - JavaScript runtime environment
- **Express 5.1.0** - Web application framework
- **OpenAI SDK 5.20.3** - OpenRouter API integration
- **Google Generative AI 0.24.1** - Gemini fallback service
- **CORS 2.8.5** - Cross-origin resource sharing
- **dotenv 17.2.2** - Environment variable management

### Development Tools
- **ESLint** - Code linting and formatting
- **Nodemon** - Development server auto-restart
- **PowerShell** - Windows terminal environment

## 📁 Project Structure

```
gigsense-app/
├── backend/
│   ├── controllers/
│   │   ├── chatController.js      # AI chatbot logic
│   │   ├── freelancerController.js # Freelancer API endpoints
│   │   └── gigController.js       # Gig listing endpoints
│   ├── data/
│   │   ├── freelancers.js         # Freelancer data (596 lines)
│   │   └── gigs.js                # Gig listings data (364 lines)
│   ├── routes/
│   │   ├── chatRoutes.js          # Chat API routes
│   │   ├── freelancerRoutes.js    # Freelancer routes
│   │   └── gigRoutes.js           # Gig routes
│   ├── utils/
│   │   └── aiClient.js            # OpenRouter/Gemini integration
│   ├── .env                       # Environment variables
│   ├── package.json               # Backend dependencies
│   └── server.js                  # Express server setup
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Chatbot.jsx         # AI chatbot interface
    │   │   ├── FreelancerProfile.jsx # Freelancer details
    │   │   ├── GigCard.jsx         # Individual gig display
    │   │   ├── GigList.jsx         # Gig listing grid
    │   │   └── Navbar.jsx          # Navigation component
    │   ├── services/
    │   │   └── api.js              # API service layer
    │   ├── styles/
    │   │   ├── App.css             # Global styles
    │   │   ├── Chatbot.css         # Chatbot styling
    │   │   ├── FreelancerProfile.css
    │   │   ├── Gig.css             # Gig card styles
    │   │   └── Navbar.css          # Navigation styles
    │   ├── App.jsx                 # Main application component
    │   └── main.jsx                # React entry point
    ├── public/
    │   └── vite.svg                # Vite logo
    ├── package.json                # Frontend dependencies
    └── vite.config.js              # Vite configuration
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- OpenRouter API key (for AI features)
- Google Gemini API key (optional fallback)

### Backend Setup

1. **Navigate to backend directory**
   ```powershell
   cd backend
   ```

2. **Install dependencies**
   ```powershell
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   FRONTEND_URL=http://localhost:5175
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   GOOGLE_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**
   ```powershell
   npm run dev
   ```

   The backend server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```powershell
   cd frontend
   ```

2. **Install dependencies**
   ```powershell
   npm install
   ```

3. **Start the development server**
   ```powershell
   npm run dev
   ```

   The frontend will run on `http://localhost:5175`

### Production Build

1. **Build the frontend**
   ```powershell
   cd frontend
   npm run build
   ```

2. **Start production backend**
   ```powershell
   cd backend
   npm start
   ```

## 🔑 API Configuration

### OpenRouter Integration
The chatbot uses OpenRouter API with the Gemma 2-9B model:
- **Model**: `google/gemma-2-9b-it`
- **Features**: Instruction-tuned for chat applications
- **Fallback**: Google Gemini Pro for reliability

### Environment Variables
```env
# Server Configuration
PORT=5000
FRONTEND_URL=http://localhost:5175

# AI Services
OPENROUTER_API_KEY=sk-or-v1-your-key-here
GOOGLE_API_KEY=your-gemini-key-here
```

## 📊 Data Structure

### Gigs Data
Each gig contains:
- Basic info (title, description, price)
- Freelancer details and ratings
- Categories and tags
- Delivery timeframes
- Review counts and featured status

### Freelancers Data
Each freelancer profile includes:
- Personal and professional information
- Skills, languages, and experience
- Portfolio showcase
- Ratings and reviews
- Availability and response times

## 🎨 Styling System

### CSS Architecture
- **CSS Custom Properties**: Theme-aware color system
- **Grid/Flexbox**: Modern layout techniques
- **Responsive Design**: Mobile-first approach
- **Animation System**: Smooth transitions and hover effects

### Theme Support
- **Light Mode**: Clean, professional appearance
- **Dark Mode**: Eye-friendly dark theme
- **Auto-detection**: System preference recognition
- **Manual Toggle**: User-controlled theme switching

### Typography
- **Primary Font**: Maiandra GD family
- **Bold Emphasis**: Maiandra GD Demi Bold for highlights
- **Fallbacks**: System font stack for reliability

## 🤖 AI Features

### Chatbot Capabilities
- **Freelancing Advice**: Project guidance and tips
- **Platform Navigation**: Help with using GigSense
- **General Assistance**: Answer questions about services
- **Context Awareness**: Understand user intent and context

### Message Formatting
- **Bold Text**: Markdown-style **text** rendering
- **Bullet Points**: Support for * • - list formats
- **Code Blocks**: Syntax highlighting for code snippets
- **Links**: Automatic URL detection and formatting

## 🚀 Deployment

### Local Development
1. Start backend server: `npm run dev` (port 5000)
2. Start frontend server: `npm run dev` (port 5175)
3. Access application at `http://localhost:5175`

### Production Deployment
1. Build frontend: `npm run build`
2. Configure production environment variables
3. Deploy backend to your hosting service
4. Serve frontend build files
5. Update CORS origins for production URLs

## 🔒 Security Features

- **CORS Protection**: Configured for specific origins
- **Environment Variables**: Secure API key management
- **Input Validation**: Server-side request validation
- **Error Handling**: Comprehensive error management

## 🧪 Testing

### Manual Testing Checklist
- [ ] Gig listings load correctly
- [ ] Freelancer profiles display properly
- [ ] Chatbot responds to messages
- [ ] Theme switching works
- [ ] Mobile responsiveness
- [ ] API endpoints return expected data

### Health Check
Visit `http://localhost:5000/api/health` to verify backend status.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Troubleshooting

### Common Issues

**Chatbot not responding:**
- Verify OpenRouter API key in `.env`
- Check backend logs for errors
- Ensure dotenv loads before AI client initialization

**CORS errors:**
- Verify frontend URL in CORS configuration
- Check port numbers match Vite config

**Font not loading:**
- Ensure Maiandra GD fonts are installed on system
- Check CSS font-family declarations

**Theme not switching:**
- Verify theme toggle button implementation
- Check CSS class application
- Clear localStorage if needed

### Debug Commands
```powershell
# Check backend health
curl http://localhost:5000/api/health

# View backend logs
npm run dev

# Check frontend build
npm run build
```

## 📞 Support

For technical support or questions about the project:
1. Check the troubleshooting section
2. Review the project structure and code comments
3. Test with the health check endpoint
4. Verify environment variable configuration

---

**Built with ❤️ using React, Node.js, and AI**