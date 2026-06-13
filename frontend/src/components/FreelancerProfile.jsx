import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { freelancerAPI } from '../services/api';
import '../styles/FreelancerProfile.css';

const FreelancerProfile = () => {
  const { id } = useParams();
  const [freelancer, setFreelancer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFreelancer = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await freelancerAPI.getFreelancerById(id);
        setFreelancer(response.data);
      } catch (err) {
        setError(err.message || 'Failed to fetch freelancer profile');
        console.error('Error fetching freelancer:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFreelancer();
  }, [id]);

  if (loading) {
    return (
      <div className="freelancer-profile-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading freelancer profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="freelancer-profile-container">
        <div className="error">
          <h3>Profile not found</h3>
          <p>{error}</p>
          <Link to="/gigs" className="back-btn">
            Back to Gigs
          </Link>
        </div>
      </div>
    );
  }

  if (!freelancer) {
    return (
      <div className="freelancer-profile-container">
        <div className="error">
          <h3>Freelancer not found</h3>
          <Link to="/gigs" className="back-btn">
            Back to Gigs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="freelancer-profile-container">
      {/* Back Navigation */}
      <div className="back-navigation">
        <Link to="/gigs" className="back-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15,18 9,12 15,6"/>
          </svg>
          Back to Gigs
        </Link>
      </div>

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-basic">
          <div className="profile-image">
            <img src={freelancer.profileImage} alt={freelancer.name} />
            <div className={`status-indicator ${freelancer.availability.toLowerCase()}`}></div>
          </div>
          
          <div className="profile-info">
            <h1>{freelancer.name}</h1>
            <h2>{freelancer.title}</h2>
            <p className="description">{freelancer.description}</p>
            
            <div className="profile-stats">
              <div className="stat">
                <div className="rating">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                  </svg>
                  <span>{freelancer.rating}</span>
                  <span className="review-count">({freelancer.reviewCount} reviews)</span>
                </div>
              </div>
              <div className="stat">
                <span className="label">Projects Completed:</span>
                <span className="value">{freelancer.completedProjects}</span>
              </div>
              <div className="stat">
                <span className="label">Member Since:</span>
                <span className="value">{freelancer.memberSince}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <div className="pricing">
            <span className="hourly-rate">{freelancer.hourlyRate}/hr</span>
            <span className="availability">{freelancer.availability}</span>
          </div>
          <button className="contact-btn primary">Contact Freelancer</button>
          <button className="hire-btn">Hire Now</button>
        </div>
      </div>

      {/* Profile Details */}
      <div className="profile-content">
        {/* Skills */}
        <section className="skills-section">
          <h3>Skills & Expertise</h3>
          <div className="skills-grid">
            {freelancer.skills.map((skill, index) => (
              <span key={index} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Additional Info */}
        <section className="additional-info">
          <div className="info-grid">
            <div className="info-item">
              <h4>Location</h4>
              <p>{freelancer.location}</p>
            </div>
            <div className="info-item">
              <h4>Languages</h4>
              <p>{freelancer.languages.join(', ')}</p>
            </div>
            <div className="info-item">
              <h4>Response Time</h4>
              <p>{freelancer.responseTime}</p>
            </div>
          </div>
        </section>

        {/* Portfolio */}
        {freelancer.portfolio && freelancer.portfolio.length > 0 && (
          <section className="portfolio-section">
            <h3>Portfolio</h3>
            <div className="portfolio-grid">
              {freelancer.portfolio.map((item) => (
                <div key={item.id} className="portfolio-item">
                  <img src={item.image} alt={item.title} />
                  <div className="portfolio-info">
                    <h4>{item.title}</h4>
                    <span className="category">{item.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recent Reviews */}
        {freelancer.recentReviews && freelancer.recentReviews.length > 0 && (
          <section className="reviews-section">
            <h3>Recent Reviews</h3>
            <div className="reviews-list">
              {freelancer.recentReviews.map((review) => (
                <div key={review.id} className="review-item">
                  <div className="review-header">
                    <div className="rating">
                      {[...Array(5)].map((_, i) => (
                        <svg 
                          key={i}
                          width="14" 
                          height="14" 
                          viewBox="0 0 24 24" 
                          fill={i < review.rating ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                        </svg>
                      ))}
                    </div>
                    <div className="review-meta">
                      <span className="reviewer">{review.reviewer}</span>
                      <span className="date">{new Date(review.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default FreelancerProfile;