import React, { useState, useEffect, useCallback } from 'react';
import { getCompanies } from '../services/api';
import CompanyCard from '../components/Company/CompanyCard';
import AddCompanyModal from '../components/Company/AddCompanyModal';
import Navbar from '../components/common/Navbar';
import toast from 'react-hot-toast';

const CompaniesPage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [city, setCity] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const fetchCompanies = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getCompanies({ search, city, sortBy, order: 'asc' });
      setCompanies(res.data.data);
    } catch {
      toast.error('Failed to load companies');
    } finally { setLoading(false); }
  }, [search, city, sortBy]);

  useEffect(() => { fetchCompanies(); }, [fetchCompanies]);

  return (
    <>
      <Navbar onSearch={setSearch} />
      <div className="page-container">
        {/* Filter Bar */}
        <div className="filter-bar">
          <label className="filter-bar-label">Select City</label>
          <div className="city-input-wrap">
            <input
              type="text"
              placeholder="Indore, Madhya Pradesh, India"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <span className="pin-icon">📍</span>
          </div>
          <button className="btn-find" onClick={fetchCompanies}>Find Company</button>
          <button className="btn-add-company" onClick={() => setShowModal(true)}>+ Add Company</button>
          <div className="sort-wrap">
            <label>Sort:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Name</option>
              <option value="averageRating">Rating</option>
              <option value="createdAt">Date Added</option>
              <option value="totalReviews">Reviews</option>
            </select>
          </div>
        </div>

        <div className="divider" />

        {/* Result count */}
        <p className="result-count">Result Found: {companies.length}</p>

        {/* List */}
        {loading ? (
          <div className="spinner-wrap"><div className="spinner" /></div>
        ) : companies.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏢</div>
            <h3>No companies found</h3>
            <p>Try a different city or add a new company.</p>
            <button className="btn-add-company" onClick={() => setShowModal(true)}>+ Add Company</button>
          </div>
        ) : (
          <div className="company-list">
            {companies.map((c) => <CompanyCard key={c._id} company={c} />)}
          </div>
        )}
      </div>

      {showModal && <AddCompanyModal onClose={() => setShowModal(false)} onSuccess={fetchCompanies} />}
    </>
  );
};

export default CompaniesPage;
