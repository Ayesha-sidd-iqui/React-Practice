import React from 'react';
import './banner.css';
import SecondaryBtn from '../../UI/Secondary-btn/SecondaryBtn';
import { Link } from 'react-router-dom';


const PromotionalBanner = () => {
  return (
    <section className="promo-banner">
      <div className="promo-content">
        <span className="promo-subtitle">LIMITED EDITORIAL RELEASE</span>
        <h2 className="promo-title">The New Season Collection 2026</h2>
        <p className="promo-description">
          Experience uncompromising luxury with our latest handcrafted pieces, designed for the modern wardrobe.
        </p>
        
        <Link to="/collection">
        <SecondaryBtn name={"Discover The Look"} style={{ color:"white"}}/></Link>
      
      </div>
    </section>
  );
};

export default PromotionalBanner;