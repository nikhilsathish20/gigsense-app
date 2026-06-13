import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import GigList from './components/GigList';
import FreelancerProfile from './components/FreelancerProfile';
import Chatbot from './components/Chatbot';
import './styles/App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('gigsense-dark-mode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save dark mode preference and apply theme
  useEffect(() => {
    localStorage.setItem('gigsense-dark-mode', JSON.stringify(darkMode));
    
    if (darkMode) {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Router>
      <div className={`app ${darkMode ? 'dark' : ''}`}>
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<GigList />} />
            <Route path="/gigs" element={<GigList />} />
            <Route path="/freelancer/:id" element={<FreelancerProfile />} />
          </Routes>
        </main>
        
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
