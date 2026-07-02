import React, { useState } from 'react';
import { X, Search, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './MobileMenu.css';
import { categories } from '../data/mockData';

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <>
      <div className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      <div className={`mobile-menu-drawer ${isOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <h2>Menu</h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="mobile-menu-content">
          <ul className="mobile-nav-list">
            <li>
              <Link to="/" onClick={onClose}>Home</Link>
            </li>
            <li>
              <Link to="/collections/all" onClick={onClose}>Shop All Products</Link>
            </li>
            <li className="menu-divider"></li>
            <li className="menu-section-title">Shop by Pet</li>
            {categories.map(cat => (
              <li key={cat.id}>
                <Link to={`/category/${cat.id}`} onClick={onClose}>
                  {cat.name} <ChevronRight size={16} />
                </Link>
              </li>
            ))}
            <li className="menu-divider"></li>
            <li>
              <Link to="#" onClick={() => { alert('Demo: Pharmacy coming soon!'); onClose(); }}>Pharmacy</Link>
            </li>
            <li>
              <Link to="#" onClick={() => { alert('Demo: Consult a Vet coming soon!'); onClose(); }}>Consult a Vet</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
