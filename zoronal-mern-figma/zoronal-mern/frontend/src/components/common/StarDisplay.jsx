import React from 'react';

const StarDisplay = ({ rating = 0, size = 18 }) => {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <span
            key={star}
            className={`star-icon${filled ? ' filled' : half ? ' half' : ''}`}
            style={{ fontSize: size }}
          >
            {half ? '★' : '★'}
          </span>
        );
      })}
    </div>
  );
};

export default StarDisplay;
