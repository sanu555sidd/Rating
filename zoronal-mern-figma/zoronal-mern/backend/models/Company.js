const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  address: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  foundedOn: { type: String, required: true },
  description: { type: String, default: '' },
  logo: { type: String, default: '' },
  averageRating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
}, { timestamps: true });

companySchema.methods.updateRatingStats = async function () {
  const Review = mongoose.model('Review');
  const stats = await Review.aggregate([
    { $match: { company: this._id } },
    { $group: { _id: '$company', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  this.averageRating = stats.length ? Math.round(stats[0].avgRating * 10) / 10 : 0;
  this.totalReviews = stats.length ? stats[0].count : 0;
  await this.save();
};

module.exports = mongoose.model('Company', companySchema);
