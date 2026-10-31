import React from 'react';

import Card from '../../../Components/PRODUCT/product-cart/Product-cart';
import { Row, Col } from 'antd';

import './deals.css';

import SaleBanners from '../../../Components/HOME/Sale-Banners/SaleBanners';


import leatherBag from '../../../assets/Classic Leather Bag.jpg';
import watch from '../../../assets/Elegant Wrist Watch.jpg';
import sunglasses from '../../../assets/Premium Sunglasses.jpg';
import sneakers from '../../../assets/Casual Sneakers.jpg';
import handbag from '../../../assets/Women Handbag.jpg';
import tshirt from '../../../assets/Classic T-Shirt.jpg';
import jacket from '../../../assets/Fashion Jacket.jpg';
import diamond from '../../../assets/Diamond Set.jpg';
import PrimaryBtn from '../../../Components/UI/Primary-btn/PrimaryBtn';
import { Link } from 'react-router-dom';


const dealProducts = [
   { id: 1, title: 'Classic Leather Bag', newPrice: 120, oldPrice: 150, img: leatherBag },
   { id: 2, title: 'Elegant Wrist Watch', newPrice: 95, oldPrice: 125, img: watch },
   { id: 3, title: 'Premium Sunglasses', newPrice: 75, oldPrice: 100, img: sunglasses },
   { id: 4, title: 'Casual Sneakers', newPrice: 110, oldPrice: 140, img: sneakers },
   { id: 5, title: 'Women Handbag', newPrice: 135, oldPrice: 170, img: handbag },
   { id: 6, title: 'Classic T-Shirt', newPrice: 45, oldPrice: 60, img: tshirt },
   { id: 7, title: 'Fashion Jacket', newPrice: 150, oldPrice: 190, img: jacket },
   { id: 8, title: 'Diamond Set', newPrice: 125, oldPrice: 160, img: diamond },
     { id: 9, title: 'Women Handbag', newPrice: 135, oldPrice: 170, img: handbag },
   { id: 10, title: 'Classic T-Shirt', newPrice: 45, oldPrice: 60, img: tshirt },
   { id: 11, title: 'Fashion Jacket', newPrice: 150, oldPrice: 190, img: jacket },
   { id: 12, title: 'Diamond Set', newPrice: 125, oldPrice: 160, img: diamond },
];

export default function Deals() {
  return (
    <div className="deals-page-container">
      
      
    <div className="deals-header">
  <div className="deals-header-text">
    <div className="deals-tag-row">
      <div className="deals-tag"></div>
      <span className="deals-label">Limited Time Offer</span>
    </div>

    <h1 className="deals-title">Today's Deals</h1>
    <p className="deals-subtitle">
      Handpicked styles at up to <strong>36% off</strong>. Grab your favourites before they are gone.
    </p>
    <Link to="/deals">
<PrimaryBtn name={"Shop Now"} style={{width:"250px"}}/></Link>
  
  </div>
</div>

      <div className="products-grid-section">
        <Row gutter={[20, 20]}>
          {dealProducts.map((product) => (
            <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
              <Card items={product}/>
            
              
            </Col>
          ))}
        </Row>
      </div>
    
<SaleBanners/>

    </div>
  );
}