const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  fullName: { type: String, required: true, trim: true },
  subject: { type: String, required: true, trim: true },
  reviewText: { type: String, required: true, trim: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  likes: { type: Number, default: 0 },
}, { timestamps: true });

reviewSchema.post('save', async function () {
  const Company = mongoose.model('Company');
  const company = await Company.findById(this.company);
  if (company) await company.updateRatingStats();
});

reviewSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    const Company = mongoose.model('Company');
    const company = await Company.findById(doc.company);
    if (company) await company.updateRatingStats();
  }
});

module.exports = mongoose.model('Review', reviewSchema);
