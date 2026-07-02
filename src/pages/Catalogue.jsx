import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProductsByCategory, categories } from '../data/mockData';
import { Filter, ChevronDown } from 'lucide-react';
import './Catalogue.css';

const Catalogue = ({ onAddToCart }) => {
  const { categoryId } = useParams();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialFilter = queryParams.get('filter') || 'All';

  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState('recommended');
  const [subType, setSubType] = useState(initialFilter);

  useEffect(() => {
    setSubType(queryParams.get('filter') || 'All');
  }, [location.search]);
  
  const currentCategory = categoryId === 'all' 
    ? { name: 'All Products' } 
    : categories.find(c => c.id === categoryId) || { name: 'Products' };

  useEffect(() => {
    let prods = getProductsByCategory(categoryId);
    
    if (subType !== 'All') {
      const searchTerms = subType.toLowerCase().split(' ');
      prods = prods.filter(p => {
        if (p.subCategory && p.subCategory.toLowerCase() === subType.toLowerCase()) return true;
        const text = (p.title + ' ' + p.type + ' ' + p.description).toLowerCase();
        return searchTerms.some(term => text.includes(term));
      });
    }
    
    // Sort logic
    if (sortBy === 'price-low') {
      prods = [...prods].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      prods = [...prods].sort((a, b) => b.price - a.price);
    }
    
    setProducts(prods);
  }, [categoryId, sortBy, subType]);

  return (
    <div className="catalogue-page container">
      <div className="breadcrumbs">
        <Link to="/">Home</Link>
        <span>/</span>
        {subType !== 'All' ? (
          <>
            <Link to={`/collections/${categoryId}`}>{currentCategory.name}</Link>
            <span>/</span>
            <span className="current">{subType}</span>
          </>
        ) : (
          <span className="current">{currentCategory.name}</span>
        )}
      </div>
      
      <div className="catalogue-header">
        <h1 className="catalogue-title">
          {subType !== 'All' ? `${currentCategory.name} - ${subType}` : currentCategory.name}
        </h1>
        <p className="product-count">{products.length} products</p>
      </div>
      
      <div className="catalogue-layout">
        {/* Sidebar Filters */}
        <aside className="catalogue-sidebar">
          <div className="filter-header">
            <Filter size={18} />
            <h3>Filters</h3>
          </div>
          
          <div className="filter-section">
            <div className="filter-title">
              <h4>Categories</h4>
              <ChevronDown size={16} />
            </div>
            <ul className="filter-list">
              <li>
                <Link to="/collections/all" className={categoryId === 'all' || !categoryId ? 'active' : ''}>
                  All Products
                </Link>
              </li>
              {categories.map(c => (
                <li key={c.id}>
                  <Link to={`/collections/${c.id}`} className={categoryId === c.id ? 'active' : ''}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="filter-section">
            <div className="filter-title">
              <h4>Price Range</h4>
              <ChevronDown size={16} />
            </div>
            <ul className="filter-list checkbox-list">
              <li><label><input type="checkbox" /> Under ₹500</label></li>
              <li><label><input type="checkbox" /> ₹500 - ₹1000</label></li>
              <li><label><input type="checkbox" /> Over ₹1000</label></li>
            </ul>
          </div>
        </aside>
        
        {/* Product Grid */}
        <div className="catalogue-main">
          {/* Mobile Filter & Category Rows */}
          <div className="mobile-only-rows">
            <div className="mobile-filter-pills">
              <button className="pill-btn filter-icon-btn"><Filter size={16} /></button>
              <button className="pill-btn">Age <ChevronDown size={14}/></button>
              <button className="pill-btn supertails-choice-pill">
                <span className="dog-icon">🐕</span> HPC's Choice
              </button>
              <button className="pill-btn vet-approved-pill">
                <span className="stethoscope-icon">🩺</span> Vet Approved
              </button>
            </div>
            
            <div className="mobile-circle-categories">
              {[
                { name: 'All', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
                { name: 'Dry Food', img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
                { name: 'Wet Food', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
                { name: 'Exclusive Combo', img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
                { name: 'Henlo', img: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
              ].map((cat, idx) => (
                <div 
                  className={`circle-category-item ${subType === cat.name ? 'active' : ''}`} 
                  key={idx}
                  onClick={() => setSubType(cat.name)}
                  style={{cursor: 'pointer'}}
                >
                  <div className="circle-img-wrapper">
                    <img src={cat.img} alt={cat.name} />
                  </div>
                  <span>{cat.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="catalogue-controls desktop-only">
            <div className="sort-control">
              <label htmlFor="sort">Sort by:</label>
              <select 
                id="sort" 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
          
          {products.length > 0 ? (
            <div className="products-grid catalogue-grid">
              {products.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart} 
                />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try changing your filters or browse all products.</p>
              <Link to="/collections/all" className="btn btn-primary" style={{marginTop: '20px'}}>View All Products</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalogue;
