const Company = require('../models/Company');
const { validationResult } = require('express-validator');

exports.createCompany = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  try {
    const { name, address, city, foundedOn, description } = req.body;
    const logo = req.file ? `/uploads/logos/${req.file.filename}` : '';
    const company = await Company.create({ name, address, city, foundedOn, description, logo });
    res.status(201).json({ success: true, data: company });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getCompanies = async (req, res) => {
  try {
    const { search, city, sortBy = 'createdAt', order = 'desc' } = req.query;
    const query = {};
    if (search) query.$or = [{ name: { $regex: search, $options: 'i' } }, { address: { $regex: search, $options: 'i' } }];
    if (city) query.city = { $regex: city, $options: 'i' };
    const companies = await Company.find(query).sort({ [sortBy]: order === 'asc' ? 1 : -1 });
    res.json({ success: true, count: companies.length, data: companies });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
    res.json({ success: true, data: company });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.updateCompany = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) updateData.logo = `/uploads/logos/${req.file.filename}`;
    const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
    res.json({ success: true, data: company });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.deleteCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndDelete(req.params.id);
    if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
    res.json({ success: true, message: 'Company deleted' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
