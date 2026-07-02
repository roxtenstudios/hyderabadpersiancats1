import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = ({ cartItems, onClearCart }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalOriginal = cartItems.reduce((total, item) => total + (item.originalPrice * item.quantity), 0);
  const savings = totalOriginal - subtotal;
  const shipping = subtotal > 0 ? (subtotal > 999 ? 0 : 50) : 0;
  const grandTotal = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    onClearCart();
  };

  if (isSuccess) {
    return (
      <div className="checkout-page container">
        <div className="success-message">
          <h2>🎉 Order Placed Successfully!</h2>
          <p>Thank you for shopping at Hyderabad Persian Cats. Your demo order has been confirmed.</p>
          <Link to="/" className="btn btn-primary">Return to Store</Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page container">
        <div className="success-message">
          <h2>Your cart is empty</h2>
          <p>You need to add some items before you can checkout.</p>
          <Link to="/" className="btn btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1 className="checkout-title">Secure Checkout</h1>
      
      <div className="checkout-content">
        <div className="checkout-form-container">
          <h3>Shipping Information</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" required placeholder="John Doe" />
            </div>
            
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" required placeholder="john@example.com" />
            </div>
            
            <div className="form-group">
              <label>Delivery Address</label>
              <textarea required rows="3" placeholder="123 Pet Street, Hyderabad"></textarea>
            </div>
            
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" required placeholder="+91 98765 43210" />
            </div>

            <button type="submit" className="btn btn-primary place-order-btn">
              Place Demo Order (₹{grandTotal})
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cartItems.map(item => (
              <div className="summary-item" key={item.id}>
                <span className="item-name">{item.title} (x{item.quantity})</span>
                <span className="item-price">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          
          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
            </div>
            {savings > 0 && (
              <div className="summary-row" style={{ color: 'var(--color-brand-green)' }}>
                <span>Total Savings</span>
                <span>- ₹{savings}</span>
              </div>
            )}
            <div className="summary-row total">
              <span>Grand Total</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
