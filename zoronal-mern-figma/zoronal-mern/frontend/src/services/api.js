import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

export const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';

// Companies
export const getCompanies = (params) => API.get('/companies', { params });
export const getCompany = (id) => API.get(`/companies/${id}`);
export const createCompany = (formData) =>
  API.post('/companies', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateCompany = (id, formData) =>
  API.put(`/companies/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteCompany = (id) => API.delete(`/companies/${id}`);

// Reviews
export const getReviews = (companyId, params) => API.get(`/reviews/${companyId}`, { params });
export const createReview = (companyId, data) => API.post(`/reviews/${companyId}`, data);
export const likeReview = (id) => API.patch(`/reviews/${id}/like`);
export const deleteReview = (id) => API.delete(`/reviews/${id}`);
