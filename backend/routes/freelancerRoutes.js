const express = require('express');
const router = express.Router();
const {
  getAllFreelancers,
  getFreelancerById,
  searchFreelancers
} = require('../controllers/freelancerController');

// GET /api/freelancers - Get all freelancers
router.get('/', getAllFreelancers);

// GET /api/freelancers/search - Search freelancers
router.get('/search', searchFreelancers);

// GET /api/freelancers/:id - Get freelancer by ID
router.get('/:id', getFreelancerById);

module.exports = router;