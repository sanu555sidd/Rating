const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { createReview, getReviews, likeReview, deleteReview } = require('../controllers/reviewController');

const validation = [
  body('fullName').notEmpty().withMessage('Full name is required'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('reviewText').notEmpty().withMessage('Review text is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be 1-5'),
];

router.route('/:companyId').get(getReviews).post(validation, createReview);
router.patch('/:id/like', likeReview);
router.delete('/:id', deleteReview);

module.exports = router;
