const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const upload = require('../config/multer');
const { createCompany, getCompanies, getCompany, updateCompany, deleteCompany } = require('../controllers/companyController');

const validation = [
  body('name').notEmpty().withMessage('Company name is required'),
  body('address').notEmpty().withMessage('Address is required'),
  body('city').notEmpty().withMessage('City is required'),
  body('foundedOn').notEmpty().withMessage('Founded date is required'),
];

router.route('/').get(getCompanies).post(upload.single('logo'), validation, createCompany);
router.route('/:id').get(getCompany).put(upload.single('logo'), updateCompany).delete(deleteCompany);

module.exports = router;
