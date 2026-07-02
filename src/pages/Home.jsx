import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { categories, getFeaturedProducts } from '../data/mockData';
import { ArrowRight, Plus } from 'lucide-react';
import './Home.css';

const Home = ({ onAddToCart }) => {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="home-page">
      
      {/* 1. Promo Banner */}
      <div className="promo-banner">
        <div className="container promo-content">
          <div className="promo-text">
            <span className="promo-highlight">Get 12% Off</span>
            <span className="promo-subtext">ON YOUR FIRST ORDER | T&C APPLY</span>
          </div>
          <div className="promo-coupon">
            <span className="coupon-label">COUPON<br/>CODE</span>
            <span className="coupon-code">NEW12</span>
          </div>
        </div>
      </div>

      {/* 2. Hero Campaign Banner */}
      <section className="image-banner-section container">
        <img 
          src="/pet-shop-web-banner-vector.jpg" 
          alt="Campaign Banner" 
          className="full-width-banner banner-rounded"
        />
      </section>

      {/* 3. Categories section */}
      <section className="categories-section container">
        <h2 className="categories-main-title">Who are you shopping for?</h2>
        <div className="category-grid">
          {categories.map((category) => (
            <Link 
              to={`/category/${category.id}`} 
              key={category.id} 
              className="category-card"
            >
              <div className="category-image-wrapper">
                <img src={category.image} alt={category.name} loading="lazy" />
              </div>
              <h3 className="category-name">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. 30 Mins Delivery Banner */}
      <section className="image-banner-section container">
        <img 
          src="/banner-0.jpg" 
          alt="30 Mins Delivery Banner" 
          className="full-width-banner banner-rounded"
        />
      </section>

      {/* 5. Pet Pharmacy Section */}
      <section className="full-width-image-section">
        <img 
          src="/banner-1.jpg" 
          alt="Pet Pharmacy Banner" 
          className="full-width-banner"
        />
      </section>

      {/* 6. Dog Corner Section */}
      <section className="corner-section dog-corner-bg">
        <div className="corner-header-image">
          <img 
            src="/banner-2.jpg" 
            alt="Dog Corner Banner" 
            className="full-width-banner" 
          />
        </div>
        
        <div className="corner-grid container">
          {[
            { title: 'Food', discount: 'Up to 30% off', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Treats', discount: 'Up to 50% off', img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Pharmacy', discount: 'Up to 20% off', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Toys', discount: 'Up to 60% off', img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Prescription diet', discount: 'Best prices', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Summer wear', discount: 'Up to 60% off', img: 'https://images.unsplash.com/photo-1544568100-847a948585b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
          ].map((item, idx) => (
            <Link to={`/collections/dog?filter=${item.title}`} className="corner-card-wrapper" key={idx}>
              <div className="corner-card">
                <div className="corner-img-container">
                  <img src={item.img} alt={item.title} className="corner-img" />
                </div>
                <div className="corner-discount-pill dog-discount-color">{item.discount}</div>
              </div>
              <h4 className="corner-card-title">{item.title}</h4>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Cat Corner Section */}
      <section className="corner-section cat-corner-bg">
        <div className="corner-header-image">
          <img 
            src="/banner-3.jpg" 
            alt="Cat Corner Banner" 
            className="full-width-banner" 
          />
        </div>
        
        <div className="corner-grid container">
          {[
            { title: 'Food', discount: 'Up to 30% off', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Treats', discount: 'Up to 50% off', img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Litter', discount: 'Up to 60% off', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Pharmacy', discount: 'Up to 20% off', img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Prescription diet', discount: 'Best prices', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
            { title: 'Summer wear', discount: 'Up to 60% off', img: 'https://images.unsplash.com/photo-1544568100-847a948585b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
          ].map((item, idx) => (
            <Link to={`/collections/cat?filter=${item.title}`} className="corner-card-wrapper" key={idx}>
              <div className="corner-card">
                <div className="corner-img-container cat-img-container">
                  <img src={item.img} alt={item.title} className="corner-img" />
                </div>
                <div className="corner-discount-strip cat-discount-color">{item.discount}</div>
              </div>
              <h4 className="corner-card-title">{item.title}</h4>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Shop by breed */}
      <section className="shop-by-breed-section container">
        <h2 className="section-title">Shop by breed</h2>
        <div className="breed-grid">
          {[
            { id: 1, title: 'Golden Retriever', img: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { id: 2, title: 'Shih Tzu', img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { id: 3, title: 'Labrador', img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { id: 4, title: 'Indie', img: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { id: 5, title: 'Persian', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { id: 6, title: 'Siamese', img: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
          ].map((breed) => (
            <Link to={`/collections/dog?filter=${breed.title}`} key={breed.id} className="breed-card-wrapper">
              <div className="breed-card">
                <img src={breed.img} alt={breed.title} className="breed-img" />
              </div>
              <h4 className="breed-title">{breed.title}</h4>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Shop by store */}
      <section className="shop-by-store-section container">
        <h2 className="section-title">Shop by store</h2>
        <div className="store-grid">
          {[
            { img: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=450&q=80' },
            { img: 'https://images.unsplash.com/photo-1529154036614-a60975f5c760?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=450&q=80' },
            { img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=450&q=80' },
            { img: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=450&q=80' },
            { img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=450&q=80' },
            { img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=450&q=80' },
          ].map((store, idx) => (
            <Link to="/collections/all" key={idx} className="store-image-link">
              <img src={store.img} alt="Store Placeholder" className="full-width-banner banner-rounded" />
            </Link>
          ))}
        </div>
      </section>

      {/* 10. Brands in focus */}
      <section className="brands-in-focus-section container">
        <h2 className="section-title">Brands in focus</h2>
        <div className="brands-grid">
          {[
            { id: 1, img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
            { id: 2, img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
            { id: 3, img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
            { id: 4, img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
            { id: 5, img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
            { id: 6, img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
          ].map((brand) => (
            <Link to="/collections/all" key={brand.id} className="brand-image-link">
               <img src={brand.img} alt="Brand Placeholder" className="full-width-banner" style={{ borderRadius: '50%' }} />
            </Link>
          ))}
        </div>
      </section>

      {/* 11. Blogs Section */}
      <section className="blogs-section container">
        <h2 className="blogs-title">Blogs</h2>
        <a href="#" className="blogs-view-all">View all</a>
        
        <Link to="#" className="blog-card">
          <div className="blog-img-wrapper">
            <img src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Dog grooming" className="blog-img" />
          </div>
          <div className="blog-content">
            <h3 className="blog-card-title">A Complete Guide to Dandruff in Dogs: Causes and Treatment</h3>
            <p className="blog-excerpt">Discover the common causes of dog dandruff and how you can treat it effectively at home to keep your pet's coat healthy and shiny.</p>
            <span className="blog-read-more">Read More <ArrowRight size={14} /></span>
          </div>
        </Link>
      </section>

      {/* Featured Products section */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Trending Now</h2>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart} 
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
