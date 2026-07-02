import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const { id, title, price, originalPrice, image, rating, reviews, badge } = product;
  
  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);

  return (
    <div className="product-card">
      {badge && <div className="product-badge">{badge}</div>}
      {discount > 0 && <div className="product-discount">{discount}% OFF</div>}
      
      <Link to={`/products/${id}`} className="product-image-link">
        <div className="product-image-container">
          <img src={image} alt={title} className="product-image" loading="lazy" />
        </div>
      </Link>
      
      <div className="product-info">
        <Link to={`/products/${id}`} className="product-title-link">
          <h3 className="product-title">{title}</h3>
        </Link>
        
        <div className="product-rating">
          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star} 
                size={14} 
                className={star <= Math.round(rating) ? 'star-filled' : 'star-empty'} 
              />
            ))}
          </div>
          <span className="review-count">({reviews})</span>
        </div>
        
        <div className="product-price-row">
          <div className="price-container">
            <span className="current-price">₹{price}</span>
            {originalPrice > price && (
              <span className="original-price">₹{originalPrice}</span>
            )}
          </div>
        </div>
        
        <button 
          className="btn btn-outline add-to-cart-btn"
          onClick={(e) => {
            e.preventDefault();
            onAddToCart(product);
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
