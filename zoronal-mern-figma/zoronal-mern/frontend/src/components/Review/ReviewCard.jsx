import React from 'react';
import StarDisplay from '../common/StarDisplay';
import { likeReview } from '../../services/api';
import toast from 'react-hot-toast';

const ReviewCard = ({ review, onLike }) => {
  const handleLike = async () => {
    try { await likeReview(review._id); onLike(review._id); }
    catch { toast.error('Failed'); }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied!');
  };

  const formatDate = (d) => {
    const date = new Date(d);
    return `${String(date.getDate()).padStart(2,'0')}-${String(date.getMonth()+1).padStart(2,'0')}-${date.getFullYear()},  ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`;
  };

  const initial = review.fullName?.charAt(0).toUpperCase() || '?';

  return (
    <div className="review-item">
      {/* Avatar */}
      <div className="review-avatar">{initial}</div>

      {/* Body */}
      <div className="review-body">
        <div className="review-top">
          <div>
            <p className="reviewer-name">{review.fullName}</p>
            <p className="review-date">{formatDate(review.createdAt)}</p>
          </div>
          <StarDisplay rating={review.rating} size={18} />
        </div>
        <p className="review-text">{review.reviewText}</p>
        <div className="review-actions">
          <button className="btn-like" onClick={handleLike}>
            👍 {review.likes > 0 ? review.likes : ''} Helpful
          </button>
          <button className="btn-share" onClick={handleShare}>
            🔗 Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
