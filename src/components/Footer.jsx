import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-title">Hyderabad Persian Cats</h3>
            <p className="footer-desc">
              Your one-stop destination for everything your pet needs. 
              We offer super fast delivery across India.
            </p>
            <div className="social-links">
              <a href="#">FB</a>
              <a href="#">IG</a>
              <a href="#">TW</a>
              <a href="#">YT</a>
            </div>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-subtitle">Shop</h4>
            <ul className="footer-links">
              <li><Link to="/collections/dogs">Dogs</Link></li>
              <li><Link to="/collections/cats">Cats</Link></li>
              <li><Link to="/collections/small-pets">Small Pets</Link></li>
              <li><Link to="/collections/pharmacy">Pharmacy</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-subtitle">Company</h4>
            <ul className="footer-links">
              <li><Link to="#">About Us</Link></li>
              <li><Link to="#">Contact Us</Link></li>
              <li><Link to="#">Careers</Link></li>
              <li><Link to="#">Blog</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-subtitle">Newsletter</h4>
            <p className="footer-desc">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Hyderabad Persian Cats Demo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
