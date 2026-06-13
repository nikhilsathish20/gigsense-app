import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Gig.css';

const GigCard = ({ gig }) => {
  const {
    title,
    description,
    price,
    rating,
    freelancer,
    freelancerId,
    category,
    deliveryTime,
    image,
    tags,
    reviews,
    featured
  } = gig;

  return (
    <div className={`gig-card ${featured ? 'featured' : ''}`}>
      {featured && <div className="featured-badge">Featured</div>}
      
      <div className="gig-image">
        <img src={image} alt={title} loading="lazy" />
        <div className="gig-category">{category}</div>
      </div>
      
      <div className="gig-content">
        <div className="gig-content-top">
          <h3 className="gig-title">{title}</h3>
          
          <p className="gig-description">
            {description.length > 100 
              ? `${description.substring(0, 100)}...` 
              : description
            }
          </p>
          
          <div className="gig-tags">
            {tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="tag more">+{tags.length - 3}</span>
            )}
          </div>
        </div>
        
        <div className="gig-content-bottom">
          <div className="gig-meta">
            <Link 
              to={`/freelancer/${freelancerId}`} 
              className="freelancer-link"
            >
              <div className="freelancer-info">
                <div className="freelancer-avatar">
                  {freelancer.charAt(0).toUpperCase()}
                </div>
                <span className="freelancer-name">{freelancer}</span>
              </div>
            </Link>
            
            <div className="gig-stats">
              <div className="rating">
                <svg 
                  width="14" 
                  height="14" 
                  viewBox="0 0 24 24" 
                  fill="currentColor"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                </svg>
                <span>{rating}</span>
                <span className="review-count">({reviews})</span>
              </div>
            </div>
          </div>
          
          <div className="gig-footer">
            <div className="delivery-time">
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
              <span>{deliveryTime}</span>
            </div>
            
            <div className="gig-price">
              <span className="price-label">Starting at</span>
              <span className="price">{price}</span>
            </div>
          </div>
          
          <button className="contact-btn">
            Contact Freelancer
          </button>
        </div>
      </div>
    </div>
  );
};

export default GigCard;