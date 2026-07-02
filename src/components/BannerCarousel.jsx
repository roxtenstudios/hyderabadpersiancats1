import React from 'react';
import './BannerCarousel.css';

const BannerCarousel = ({ banners }) => {
  return (
    <div className="banner-carousel-container container">
      <div className="banner-carousel-track">
        {banners.map((img, idx) => (
          <div className="banner-carousel-slide" key={idx}>
            <img src={img} alt={`Banner ${idx + 1}`} className="banner-carousel-img" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BannerCarousel;
