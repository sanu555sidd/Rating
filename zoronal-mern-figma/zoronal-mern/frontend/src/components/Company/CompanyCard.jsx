import React from 'react';
import { useNavigate } from 'react-router-dom';
import StarDisplay from '../common/StarDisplay';
import { BASE_URL } from '../../services/api';

const CompanyCard = ({ company }) => {
  const navigate = useNavigate();
  const initial = company.name?.charAt(0).toUpperCase() || '?';
  const logoSrc = company.logo ? `${BASE_URL}${company.logo}` : null;

  // generate a color for the logo background based on name
  const colors = ['#1a2340', '#2d6a4f', '#c77dff', '#f4a261', '#264653', '#e76f51'];
  const colorIdx = company.name ? company.name.charCodeAt(0) % colors.length : 0;

  return (
    <div className="company-card">
      {/* Logo */}
      <div className="company-logo-box" style={{ background: logoSrc ? undefined : colors[colorIdx] }}>
        {logoSrc ? <img src={logoSrc} alt={company.name} /> : initial}
      </div>

      {/* Info */}
      <div className="company-info">
        <h3 className="company-name">{company.name}</h3>
        <div className="company-address">
          <span className="pin">📍</span>
          <span>{company.address}</span>
        </div>
        <div className="company-rating-row">
          <span className="rating-number">{company.averageRating > 0 ? company.averageRating.toFixed(1) : '0.0'}</span>
          <StarDisplay rating={company.averageRating} />
          {company.totalReviews > 0 && (
            <span className="reviews-count">{company.totalReviews} Reviews</span>
          )}
        </div>
      </div>

      {/* Right meta */}
      <div className="company-meta">
        <p className="company-founded">
          {company.foundedOn ? `Founded on ${company.foundedOn}` : `Reg. Date  ${company.foundedOn || ''}`}
        </p>
        <button className="btn-detail" onClick={() => navigate(`/companies/${company._id}`)}>
          Detail Review
        </button>
      </div>
    </div>
  );
};

export default CompanyCard;
