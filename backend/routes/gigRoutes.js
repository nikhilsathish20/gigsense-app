const express = require('express');
const router = express.Router();
const {
  getAllGigs,
  getGigById,
  getGigsByCategory,
  searchGigs
} = require('../controllers/gigController');

// GET /api/gigs - Get all gigs
router.get('/', getAllGigs);

// GET /api/gigs/search - Search gigs
router.get('/search', searchGigs);

// GET /api/gigs/category/:category - Get gigs by category
router.get('/category/:category', getGigsByCategory);

// GET /api/gigs/:id - Get gig by ID
router.get('/:id', getGigById);

module.exports = router;