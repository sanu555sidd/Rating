import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCompany, getReviews } from '../services/api';
import { BASE_URL } from '../services/api';
import ReviewCard from '../components/Review/ReviewCard';
import AddReviewModal from '../components/Review/AddReviewModal';
import StarDisplay from '../components/common/StarDisplay';
import Navbar from '../components/common/Navbar';
import toast from 'react-hot-toast';

const CompanyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');

  const fetchCompany = useCallback(async () => {
    try {
      const res = await getCompany(id);
      setCompany(res.data.data);
    } catch {
      toast.error('Company not found');
      navigate('/');
    }
  }, [id, navigate]);

  const fetchReviews = useCallback(async () => {
    try {
      const res = await getReviews(id, { sortBy, order });
      setReviews(res.data.data);
      setAverageRating(res.data.averageRating);
    } catch { toast.error('Failed to load reviews'); }
  }, [id, sortBy, order]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await Promise.all([fetchCompany(), fetchReviews()]);
      setLoading(false);
    };
    load();
  }, [fetchCompany, fetchReviews]);

  const handleLike = (reviewId) => {
    setReviews((prev) => prev.map((r) => r._id === reviewId ? { ...r, likes: r.likes + 1 } : r));
  };

  if (loading) return (
    <>
      <Navbar />
      <div className="spinner-wrap"><div className="spinner" /></div>
    </>
  );

  if (!company) return null;

  const logoSrc = company.logo ? `${BASE_URL}${company.logo}` : null;
  const initial = company.name?.charAt(0).toUpperCase();
  const colors = ['#1a2340', '#2d6a4f', '#c77dff', '#f4a261', '#264653', '#e76f51'];
  const colorIdx = company.name ? company.name.charCodeAt(0) % colors.length : 0;

  return (
    <>
      <Navbar />
      <div className="page-container detail-page">
        {/* Back */}
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back to Companies
        </button>

        {/* Company Header Card */}
        <div className="company-header-card">
          {/* Logo */}
          <div className="company-logo-box" style={{ background: logoSrc ? undefined : colors[colorIdx], width: 90, height: 90 }}>
            {logoSrc ? <img src={logoSrc} alt={company.name} /> : initial}
          </div>

          {/* Info */}
          <div className="company-header-info">
            <h2 className="company-name">{company.name}</h2>
            <div className="company-address">
              <span className="pin">📍</span>
              <span>{company.address}</span>
            </div>
            <div className="company-rating-row">
              <span className="rating-number">{averageRating > 0 ? averageRating.toFixed(1) : '0.0'}</span>
              <StarDisplay rating={averageRating} />
              {reviews.length > 0 && (
                <span className="reviews-count">{reviews.length} Reviews</span>
              )}
            </div>
          </div>

          {/* Right actions */}
          <div className="company-header-actions">
            <p className="company-founded" style={{ marginBottom: 0 }}>
              Founded on {company.foundedOn}
            </p>
            <button className="btn-add-review" onClick={() => setShowReviewModal(true)}>
              + Add Review
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <div className="reviews-sort-bar">
            <p className="result-count" style={{ padding: 0 }}>Result Found: {reviews.length}</p>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: '#555' }}>Sort by:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="createdAt">Date</option>
                <option value="rating">Rating</option>
                <option value="likes">Most Helpful</option>
              </select>
              <select value={order} onChange={(e) => setOrder(e.target.value)}>
                <option value="desc">Newest</option>
                <option value="asc">Oldest</option>
              </select>
            </div>
          </div>

          {reviews.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">💬</div>
              <h3>No reviews yet</h3>
              <p>Be the first to review this company!</p>
              <button className="btn-add-review" onClick={() => setShowReviewModal(true)}>+ Add Review</button>
            </div>
          ) : (
            reviews.map((r) => <ReviewCard key={r._id} review={r} onLike={handleLike} />)
          )}
        </div>
      </div>

      {showReviewModal && (
        <AddReviewModal
          companyId={id}
          onClose={() => setShowReviewModal(false)}
          onSuccess={() => { fetchReviews(); fetchCompany(); }}
        />
      )}
    </>
  );
};

export default CompanyDetailPage;
