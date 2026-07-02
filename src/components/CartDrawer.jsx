import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import './CartDrawer.css';

const CartDrawer = ({ isOpen, onClose, cartItems, onRemoveFromCart, onUpdateQuantity }) => {
  const navigate = useNavigate();
  
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalOriginal = cartItems.reduce((total, item) => total + (item.originalPrice * item.quantity), 0);
  const savings = totalOriginal - subtotal;

  if (!isOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={onClose}></div>
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart ({cartItems.length})</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={64} className="empty-icon" />
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything yet.</p>
            <button className="btn btn-primary" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="cart-item-details">
                    <Link to={`/products/${item.id}`} onClick={onClose} className="item-title">
                      {item.title}
                    </Link>
                    <div className="item-price">
                      <span className="current">₹{item.price}</span>
                      {item.originalPrice > item.price && (
                        <span className="original">₹{item.originalPrice}</span>
                      )}
                    </div>
                    
                    <div className="item-actions">
                      <div className="qty-control">
                        <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <button 
                        className="remove-btn"
                        onClick={() => onRemoveFromCart(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              {savings > 0 && (
                <div className="cart-savings">
                  You are saving ₹{savings} on this order!
                </div>
              )}
              
              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span className="summary-value">₹{subtotal}</span>
              </div>
              <p className="shipping-note">Taxes and shipping calculated at checkout</p>
              
              <button 
                className="btn btn-primary checkout-btn"
                onClick={() => {
                  onClose();
                  navigate('/checkout');
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
