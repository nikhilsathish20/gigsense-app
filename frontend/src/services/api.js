import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const errorMessage = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(errorMessage));
  }
);

// Gig API methods
export const gigAPI = {
  // Get all gigs
  getAllGigs: () => api.get('/gigs'),
  
  // Get gig by ID
  getGigById: (id) => api.get(`/gigs/${id}`),
  
  // Search gigs
  searchGigs: (params) => api.get('/gigs/search', { params }),
  
  // Get gigs by category
  getGigsByCategory: (category) => api.get(`/gigs/category/${category}`)
};

// Freelancer API methods
export const freelancerAPI = {
  // Get all freelancers
  getAllFreelancers: () => api.get('/freelancers'),
  
  // Get freelancer by ID
  getFreelancerById: (id) => api.get(`/freelancers/${id}`),
  
  // Search freelancers
  searchFreelancers: (params) => api.get('/freelancers/search', { params })
};

// Chat API methods
export const chatAPI = {
  // Send chat message
  sendMessage: (message) => api.post('/chat', { message }),
  
  // Get chat suggestions
  getSuggestions: () => api.get('/chat/suggestions')
};

// Health check
export const healthAPI = {
  check: () => api.get('/health')
};

export default api;