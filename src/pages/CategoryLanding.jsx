import React from 'react';
import { Link } from 'react-router-dom';
import BannerCarousel from '../components/BannerCarousel';
import './CategoryLanding.css';

const CategoryLanding = () => {
  return (
    <div className="dog-landing-page">
      {/* 1. Hero Promo Banner */}
      <section className="dl-promo-banner-section container">
        <Link to="/collections/dog">
          <img 
            src="/banner-4.jpg" 
            alt="Pookies Payday Party" 
            className="dl-full-width-banner" 
          />
        </Link>
      </section>

      {/* 2. Top Quick Links */}
      <section className="dl-quick-links container">
        {[
          { title: 'Food', bg: '#d6f582', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
          { title: 'Pharmacy', bg: '#d6f582', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
          { title: 'Pet Clinics', bg: '#d6f582', img: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
          { title: 'Pet Spa', bg: '#d6f582', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', badge: 'Trending' },
        ].map((item, idx) => (
          <Link to={`/collections/dog?filter=${item.title}`} key={idx} className="dl-quick-card">
            {item.badge && <span className="dl-badge-blue">{item.badge}</span>}
            <div className="dl-quick-img-wrapper">
              <img src={item.img} alt={item.title} />
            </div>
            <div className="dl-quick-title" style={{ backgroundColor: item.bg }}>
              {item.title}
            </div>
          </Link>
        ))}
      </section>

      {/* 3. Coupon Banner */}
      <section className="dl-banner-section container">
        <Link to="/collections/dog">
          <img 
            src="/banner-5.jpg" 
            alt="Get 12% Off Coupon" 
            className="dl-full-width-banner dl-rounded-banner" 
          />
        </Link>
      </section>

      {/* 4. Just Launched Banner */}
      <section className="dl-banner-section container">
        <Link to="/collections/dog">
          <img 
            src="/banner-6.jpg" 
            alt="Just Launched Premium Nutrition" 
            className="dl-full-width-banner dl-rounded-banner" 
          />
        </Link>
      </section>

      {/* 5. Shop by Breed */}
      <section className="dl-grid-section container">
        <h2 className="dl-section-title">Shop by breed</h2>
        <div className="dl-breed-grid">
          {[
            { name: 'Golden Retriever', img: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Shih Tzu', img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Labrador', img: 'https://images.unsplash.com/photo-1575485670541-824ff288aaf8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'German Shepherd', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Beagle', img: 'https://images.unsplash.com/photo-1581888227599-779811939961?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Indie', img: 'https://images.unsplash.com/photo-1544568100-847a948585b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Cocker Spaniel', img: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Husky', img: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
          ].map((breed, idx) => (
            <Link to={`/collections/dog?filter=${breed.name}`} key={idx} className="dl-breed-card">
              <div className="dl-breed-img-wrapper">
                <img src={breed.img} alt={breed.name} />
              </div>
              <h3 className="dl-breed-name">{breed.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. 30 Mins Cashback Banner */}
      <section className="dl-banner-section container">
        <Link to="/collections/dog">
          <img 
            src="/banner-7.jpg" 
            alt="30 Mins Delivery Cashback" 
            className="dl-full-width-banner dl-rounded-banner" 
          />
        </Link>
      </section>

      {/* 7. Food Essentials */}
      <section className="dl-grid-section container">
        <h2 className="dl-section-title">Food essentials</h2>
        <div className="dl-standard-grid">
          {[
            { name: 'Dry food', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Wet food', img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Treats', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Prescription food', img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Baked food', img: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Food supplements', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Fresh food', img: 'https://images.unsplash.com/photo-1529154036614-a60975f5c760?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { title: 'Prescript diet', name: 'Premium food', img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
          ].map((item, idx) => (
            <Link to={`/collections/dog?filter=${item.title || item.name}`} key={idx} className="dl-item-card">
              <div className="dl-item-box">
                <img src={item.img} alt={item.name} />
              </div>
              <h3 className="dl-item-name">{item.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Banner Carousel 1 */}
      <BannerCarousel banners={[
        '/banner-8.jpg',
        '/banner-9.jpg',
        '/banner-0.jpg'
      ]} />

      {/* 8. Healthcare */}
      <section className="dl-grid-section container">
        <h2 className="dl-section-title">Healthcare</h2>
        <div className="dl-standard-grid">
          {[
            { name: 'HPC+ clinic', img: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', badge: 'FEAR-FREE', badgeColor: '#d6f582' },
            { name: 'Skin care', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Dewormer', img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Tick & fleas', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Joint care', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Kidney care', img: 'https://images.unsplash.com/photo-1529154036614-a60975f5c760?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Cardiac care', img: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Combo', img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', badge: 'SELLING FAST', badgeColor: '#d6f582' },
          ].map((item, idx) => (
            <Link to={`/collections/dog?filter=${item.name}`} key={idx} className="dl-item-card">
              <div className="dl-item-box">
                <img src={item.img} alt={item.name} />
                {item.badge && <span className="dl-badge-bottom" style={{ backgroundColor: item.badgeColor }}>{item.badge}</span>}
              </div>
              <h3 className="dl-item-name">{item.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Lifestyle and accessories */}
      <section className="dl-grid-section container">
        <h2 className="dl-section-title">Lifestyle and accessories</h2>
        <div className="dl-standard-grid">
          {[
            { name: 'Monsoon wear', img: 'https://images.unsplash.com/photo-1544568100-847a948585b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80', badge: 'TRENDING', badgeColor: '#d6f582' },
            { name: 'Pet parent', img: 'https://images.unsplash.com/photo-1581888227599-779811939961?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Toys', img: 'https://images.unsplash.com/photo-1575485670541-824ff288aaf8?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Walk essentials', img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Grooming tools', img: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Beds & mats', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Travel supplies', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Bath & body', img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
          ].map((item, idx) => (
            <Link to={`/collections/dog?filter=${item.name}`} key={idx} className="dl-item-card">
              <div className="dl-item-box">
                <img src={item.img} alt={item.name} />
                {item.badge && <span className="dl-badge-bottom" style={{ backgroundColor: item.badgeColor }}>{item.badge}</span>}
              </div>
              <h3 className="dl-item-name">{item.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Banner Carousel 2 */}
      <BannerCarousel banners={[
        'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      ]} />

      {/* 10. Pet parent */}
      <section className="dl-grid-section container">
        <h2 className="dl-section-title">Pet parent</h2>
        <div className="dl-standard-grid">
          {[
            { name: 'Fashion', img: 'https://images.unsplash.com/photo-1529154036614-a60975f5c760?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Key chains', img: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Accessories', img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Wall art', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Pet-safe plants', img: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Everyday carry', img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { name: 'Mugs', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
            { title: 'Grooming', name: 'Stationary', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
          ].map((item, idx) => (
            <Link to={`/collections/dog?filter=${item.title || item.name}`} key={idx} className="dl-item-card">
              <div className="dl-item-box">
                <img src={item.img} alt={item.name} />
              </div>
              <h3 className="dl-item-name">{item.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. Pharmacy Banner Complex */}
      <section className="dl-pharmacy-complex container">
        <div className="dl-pharmacy-explore-top">
          <span>Explore more</span> &gt;
        </div>
        
        <div className="dl-pharmacy-blue-bg">
          <div className="dl-pharmacy-blue-content">
            <div className="dl-pharmacy-text">
              <h2 style={{ textAlign: 'center' }}>India's #1 pet pharmacy</h2>
              <p style={{ textAlign: 'center' }}>Pet care products</p>
            </div>
          </div>
        </div>
          
        <div className="dl-pharmacy-cards-row">
          {[
            { name: 'Joint care', discount: '14% off', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
            { name: 'Tick & fleas', discount: '20% off', img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
            { name: 'Dewormers', discount: '20% off', img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
            { name: 'Supplements', discount: '15% off', img: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' },
          ].map((card, idx) => (
            <Link to={`/collections/dog?filter=${card.name}`} key={idx} className="dl-pharmacy-card">
              <div className="dl-pharmacy-card-img">
                <img src={card.img} alt={card.name} />
              </div>
              <div className="dl-pharmacy-discount">Up to {card.discount}</div>
              <div className="dl-pharmacy-card-name">{card.name}</div>
            </Link>
          ))}
        </div>
        
        <div className="dl-pharmacy-explore-bottom"></div>
      </section>

      {/* 12. Brands in focus (Image Placeholders) */}
      <section className="dl-brands-section container">
        <h2 className="dl-section-title">Brands in focus</h2>
        <div className="dl-brands-grid">
          {[
            { img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
            { img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
            { img: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
            { img: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80' },
          ].map((brand, idx) => (
            <Link to="/collections/dog" key={idx} className="dl-brand-link">
               <img src={brand.img} alt="Brand Placeholder" className="dl-full-width-banner" style={{ borderRadius: '50%' }} />
            </Link>
          ))}
        </div>
      </section>

      {/* 13. Trust Badges */}
      <section className="dl-trust-badges container">
        <div className="dl-trust-grid">
          <div className="dl-trust-item">
            <div className="dl-trust-icon">🚚</div>
            <div className="dl-trust-text">
              <strong>24hr Delivery</strong>
              <span>In 24 cities</span>
            </div>
          </div>
          <div className="dl-trust-item">
            <div className="dl-trust-icon">🐾</div>
            <div className="dl-trust-text">
              <strong>1,50,000+</strong>
              <span>Happy pet parents</span>
            </div>
          </div>
          <div className="dl-trust-item">
            <div className="dl-trust-icon">🩺</div>
            <div className="dl-trust-text">
              <strong>Complimentary vet consult</strong>
              <span>For every new member</span>
            </div>
          </div>
          <div className="dl-trust-item">
            <div className="dl-trust-icon">💊</div>
            <div className="dl-trust-text">
              <strong>Pet Pharmacy</strong>
              <span>Exclusive</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default CategoryLanding;
