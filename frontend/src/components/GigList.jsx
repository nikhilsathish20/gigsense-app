import React, { useState, useEffect } from 'react';
import GigCard from './GigCard';
import { gigAPI } from '../services/api';
import '../styles/Gig.css';

const GigList = () => {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  // Categories for filtering
  const categories = [
    'all',
    'Graphic Design',
    'Programming & Tech',
    'Writing & Translation',
    'Design',
    'Digital Marketing',
    'Video & Animation',
    'Data Science',
    'E-commerce'
  ];

  // Fetch gigs on component mount
  useEffect(() => {
    fetchGigs();
  }, []);

  const fetchGigs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await gigAPI.getAllGigs();
      setGigs(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch gigs');
      console.error('Error fetching gigs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {};
      if (searchQuery) params.q = searchQuery;
      if (selectedCategory !== 'all') params.category = selectedCategory;
      if (priceRange.min) params.minPrice = priceRange.min;
      if (priceRange.max) params.maxPrice = priceRange.max;
      
      const response = await gigAPI.searchGigs(params);
      setGigs(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to search gigs');
      console.error('Error searching gigs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange({ min: '', max: '' });
    fetchGigs();
  };

  if (loading) {
    return (
      <div className="gig-list-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading amazing gigs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="gig-list-container">
        <div className="error">
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
          <button onClick={fetchGigs} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="gig-list-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find the Perfect Freelancer for Your Project</h1>
          <p>Discover talented professionals ready to bring your ideas to life</p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="search-section">
        <div className="search-container">
          <div className="search-bar">
            <input
              type="text"
              placeholder="What service are you looking for?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch} className="search-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
          </div>

          <div className="filters">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>

            <div className="price-range">
              <input
                type="number"
                placeholder="Min $"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
              />
              <input
                type="number"
                placeholder="Max $"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
              />
            </div>

            <button onClick={handleReset} className="reset-btn">
              Reset
            </button>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="results-section">
        <div className="results-header">
          <h2>
            {searchQuery || selectedCategory !== 'all' || priceRange.min || priceRange.max
              ? `Search Results (${gigs.length})`
              : `All Gigs (${gigs.length})`
            }
          </h2>
        </div>

        {gigs.length === 0 ? (
          <div className="no-results">
            <h3>No gigs found</h3>
            <p>Try adjusting your search criteria or browse all categories.</p>
            <button onClick={handleReset} className="browse-all-btn">
              Browse All Gigs
            </button>
          </div>
        ) : (
          <div className="gig-grid-wrapper">
            <div className="gig-grid">
              {gigs.map(gig => (
                <GigCard key={gig.id} gig={gig} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default GigList;