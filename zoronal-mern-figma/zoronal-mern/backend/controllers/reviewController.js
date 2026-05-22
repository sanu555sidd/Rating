const Review = require('../models/Review');
const Company = require('../models/Company');
const { validationResult } = require('express-validator');

exports.createReview = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  try {
    const company = await Company.findById(req.params.companyId);
    if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
    const { fullName, subject, reviewText, rating } = req.body;
    const review = await Review.create({ company: req.params.companyId, fullName, subject, reviewText, rating });
    res.status(201).json({ success: true, data: review });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getReviews = async (req, res) => {
  try {
    const { sortBy = 'createdAt', order = 'desc' } = req.query;
    const allowed = ['createdAt', 'rating', 'likes'];
    const sortField = allowed.includes(sortBy) ? sortBy : 'createdAt';
    const reviews = await Review.find({ company: req.params.companyId }).sort({ [sortField]: order === 'asc' ? 1 : -1 });
    const totalRating = reviews.reduce((s, r) => s + r.rating, 0);
    const averageRating = reviews.length ? parseFloat((totalRating / reviews.length).toFixed(1)) : 0;
    res.json({ success: true, count: reviews.length, averageRating, data: reviews });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.likeReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, { $inc: { likes: 1 } }, { new: true });
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    res.json({ success: true, data: review });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    res.json({ success: true, message: 'Review deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
