const freelancers = require('../data/freelancers');

// Get all freelancers
const getAllFreelancers = (req, res) => {
  try {
    res.json({
      success: true,
      data: freelancers,
      message: 'Freelancers retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving freelancers',
      error: error.message
    });
  }
};

// Get freelancer by ID
const getFreelancerById = (req, res) => {
  try {
    const { id } = req.params;
    const freelancer = freelancers.find(f => f.id === parseInt(id));
    
    if (!freelancer) {
      return res.status(404).json({
        success: false,
        message: 'Freelancer not found'
      });
    }
    
    res.json({
      success: true,
      data: freelancer,
      message: 'Freelancer retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving freelancer',
      error: error.message
    });
  }
};

// Search freelancers
const searchFreelancers = (req, res) => {
  try {
    const { q, skills, location, minRate, maxRate } = req.query;
    let filteredFreelancers = [...freelancers];
    
    // Text search
    if (q) {
      filteredFreelancers = filteredFreelancers.filter(freelancer =>
        freelancer.name.toLowerCase().includes(q.toLowerCase()) ||
        freelancer.title.toLowerCase().includes(q.toLowerCase()) ||
        freelancer.description.toLowerCase().includes(q.toLowerCase()) ||
        freelancer.skills.some(skill => skill.toLowerCase().includes(q.toLowerCase()))
      );
    }
    
    // Skills filter
    if (skills) {
      const skillsArray = skills.split(',').map(s => s.trim().toLowerCase());
      filteredFreelancers = filteredFreelancers.filter(freelancer =>
        skillsArray.some(skill =>
          freelancer.skills.some(freelancerSkill =>
            freelancerSkill.toLowerCase().includes(skill)
          )
        )
      );
    }
    
    // Location filter
    if (location) {
      filteredFreelancers = filteredFreelancers.filter(freelancer =>
        freelancer.location.toLowerCase().includes(location.toLowerCase())
      );
    }
    
    // Rate range filter
    if (minRate) {
      filteredFreelancers = filteredFreelancers.filter(freelancer =>
        parseInt(freelancer.hourlyRate.replace('$', '')) >= parseInt(minRate)
      );
    }
    
    if (maxRate) {
      filteredFreelancers = filteredFreelancers.filter(freelancer =>
        parseInt(freelancer.hourlyRate.replace('$', '')) <= parseInt(maxRate)
      );
    }
    
    res.json({
      success: true,
      data: filteredFreelancers,
      message: 'Search results retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching freelancers',
      error: error.message
    });
  }
};

module.exports = {
  getAllFreelancers,
  getFreelancerById,
  searchFreelancers
};