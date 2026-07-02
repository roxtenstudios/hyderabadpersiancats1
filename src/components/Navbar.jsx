import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Menu, User, MapPin, ChevronDown, LocateFixed } from 'lucide-react';
import MobileMenu from './MobileMenu';
import './Navbar.css';

const Navbar = ({ cartCount, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const handleProfileClick = () => {
    alert("Profile feature is coming soon to this demo! Stay tuned.");
  };

  return (
    <header className="navbar">
      {/* 1. Dark Top Bar */}
      <div className="navbar-top-dark">
        <div className="navbar-container navbar-top-content">
          <button className="icon-btn hamburger-btn" onClick={() => setIsMenuOpen(true)}>
            <Menu size={24} color="#ffffff" />
          </button>
          
          <Link to="/" className="navbar-logo">

            <span className="logo-text">Hyderabad Persian Cats</span>
          </Link>

          <div className="navbar-right-icons">

            <button className="icon-btn" onClick={handleProfileClick}>
              <User size={22} color="#ffffff" />
            </button>
            <button className="icon-btn cart-btn-relative" onClick={onCartClick}>
              <ShoppingCart size={22} color="#ffffff" />
              {cartCount > 0 && <span className="cart-badge-orange">{cartCount}</span>}
            </button>
          </div>
        </div>
      </div>
      
      {/* 2. Search Bar Sub-header */}
      <div className="navbar-search-bar">
        <div className="search-input-wrapper">
          <input type="text" placeholder="Search for royal canin" />
          <button className="search-submit-btn">
            <Search size={20} color="#000000" />
          </button>
        </div>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
};

export default Navbar;
