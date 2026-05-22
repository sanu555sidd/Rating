import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <nav className="navbar">
      {/* Brand */}
      <div className="navbar-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <div className="brand-star">★</div>
        <div className="brand-text">
          Review<span className='amp'>&<span className='rate'>RATE</span></span>
        </div>
      </div>

      {/* Center Search */}
      <form className="navbar-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="search-icon">🔍</span>
      </form>

      {/* Auth Links */}
      <div className="navbar-actions">
        <a href="#signup">SignUp</a>
        <a href="#login">Login</a>
      </div>
    </nav>
  );
};

export default Navbar;
