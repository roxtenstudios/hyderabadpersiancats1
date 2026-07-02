import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { getProductById } from '../data/mockData';
import './ProductDetails.css';

const ProductDetails = ({ onAddToCart }) => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const p = getProductById(productId);
    setProduct(p);
    setActiveImage(0);
  }, [productId]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '20px' }}>Return to Home</Link>
      </div>
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const allImages = product.images || [product.image];

  return (
    <div className="pdp-page container">
      <div className="breadcrumbs">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to={`/collections/${product.category}`}>{product.category}</Link>
        <span>/</span>
        <span className="current">{product.title}</span>
      </div>

      <div className="pdp-grid">
        {/* Image Gallery */}
        <div className="pdp-gallery">
          <div className="main-image-container">
            {product.badge && <div className="product-badge pdp-badge">{product.badge}</div>}
            <img src={allImages[activeImage]} alt={product.title} className="main-image" />
          </div>
          
          {allImages.length > 1 && (
            <div className="thumbnail-list">
              {allImages.map((img, index) => (
                <div 
                  key={index} 
                  className={`thumbnail ${activeImage === index ? 'active' : ''}`}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={img} alt={`${product.title} thumbnail ${index + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="pdp-info">
          <h1 className="pdp-title">{product.title}</h1>
          
          <div className="pdp-rating-row">
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                  key={star} 
                  size={16} 
                  className={star <= Math.round(product.rating) ? 'star-filled' : 'star-empty'} 
                />
              ))}
            </div>
            <span className="pdp-rating-text">{product.rating} Rating</span>
            <span className="pdp-reviews-text">({product.reviews} Reviews)</span>
          </div>
          
          <div className="pdp-price-container">
            <span className="pdp-current-price">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="pdp-original-price">₹{product.originalPrice}</span>
                <span className="pdp-discount">{discount}% OFF</span>
              </>
            )}
          </div>
          <p className="taxes-text">Inclusive of all taxes</p>
          
          <div className="pdp-action-area">
            <div className="quantity-selector">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="qty-btn"
              >-</button>
              <span className="qty-value">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="qty-btn"
              >+</button>
            </div>
            
            <button 
              className="btn btn-primary add-to-cart-large"
              onClick={() => {
                for(let i=0; i<quantity; i++) {
                  onAddToCart(product);
                }
                // Optional: show a toast or feedback
              }}
            >
              Add to Cart
            </button>
          </div>
          
          <div className="pdp-benefits">
            <div className="benefit-item">
              <Truck size={20} className="benefit-icon" />
              <span>Super Fast Delivery</span>
            </div>
            <div className="benefit-item">
              <ShieldCheck size={20} className="benefit-icon" />
              <span>Genuine Product</span>
            </div>
            <div className="benefit-item">
              <RefreshCcw size={20} className="benefit-icon" />
              <span>Easy Returns</span>
            </div>
          </div>
          
          <div className="pdp-description-section">
            <h3>Description</h3>
            <p className="pdp-description">{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
