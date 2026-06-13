const gigs = require('../data/gigs');

// Get all gigs
const getAllGigs = (req, res) => {
  try {
    res.json({
      success: true,
      data: gigs,
      message: 'Gigs retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving gigs',
      error: error.message
    });
  }
};

// Get gig by ID
const getGigById = (req, res) => {
  try {
    const { id } = req.params;
    const gig = gigs.find(g => g.id === parseInt(id));
    
    if (!gig) {
      return res.status(404).json({
        success: false,
        message: 'Gig not found'
      });
    }
    
    res.json({
      success: true,
      data: gig,
      message: 'Gig retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving gig',
      error: error.message
    });
  }
};

// Get gigs by category
const getGigsByCategory = (req, res) => {
  try {
    const { category } = req.params;
    const filteredGigs = gigs.filter(gig => 
      gig.category.toLowerCase() === category.toLowerCase()
    );
    
    res.json({
      success: true,
      data: filteredGigs,
      message: `Gigs in ${category} category retrieved successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving gigs by category',
      error: error.message
    });
  }
};

// Search gigs
const searchGigs = (req, res) => {
  try {
    const { q, minPrice, maxPrice, category } = req.query;
    let filteredGigs = [...gigs];
    
    // Text search
    if (q) {
      filteredGigs = filteredGigs.filter(gig =>
        gig.title.toLowerCase().includes(q.toLowerCase()) ||
        gig.description.toLowerCase().includes(q.toLowerCase()) ||
        gig.tags.some(tag => tag.toLowerCase().includes(q.toLowerCase()))
      );
    }
    
    // Price range filter
    if (minPrice) {
      filteredGigs = filteredGigs.filter(gig =>
        parseInt(gig.price.replace('$', '')) >= parseInt(minPrice)
      );
    }
    
    if (maxPrice) {
      filteredGigs = filteredGigs.filter(gig =>
        parseInt(gig.price.replace('$', '')) <= parseInt(maxPrice)
      );
    }
    
    // Category filter
    if (category) {
      filteredGigs = filteredGigs.filter(gig =>
        gig.category.toLowerCase() === category.toLowerCase()
      );
    }
    
    res.json({
      success: true,
      data: filteredGigs,
      message: 'Search results retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching gigs',
      error: error.message
    });
  }
};

module.exports = {
  getAllGigs,
  getGigById,
  getGigsByCategory,
  searchGigs
};