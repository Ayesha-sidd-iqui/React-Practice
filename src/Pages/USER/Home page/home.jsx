import React from "react";
import { Row, Col } from "antd";
import Card from "../../../Components/PRODUCT/product-cart/Product-cart";

import "./home.css";

import Hero from "../../../Components/HOME/HeroSection/hero";

import Features from "../../../Components/HOME/Features/features";
import PromotionalBanner from "../../../Components/HOME/promotional-banner/banner";

import SaleBanners from "../../../Components/HOME/Sale-Banners/SaleBanners";
import USerCategories from "../../../Components/HOME/Categories/Categories";
import Reviews from "../../../Components/HOME/review/review";


    

const reviews = [
    {
      id: 1,
      name: 'Sophia Laurent',
      location: 'Paris, France',
      comment: 'The quality of the silk and tailoring is exceptional. Truly embodies quiet luxury and modern elegance.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Elena Rostova',
      location: 'Milan, Italy',
      comment: 'An absolute masterpiece of a collection. The warm neutral palette fits my everyday wardrobe perfectly.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Victoria Sinclair',
      location: 'London, UK',
      comment: 'Impeccable customer service and fast shipping. The pieces look and feel high-end in every detail.',
      rating: 4,
    },
      {
      id: 4,
      name: ' Sinclair',
      location: 'London',
      comment: 'Impeccable customer service and fast shipping. The pieces look and feel high-end in every detail.',
      rating: 3,
    },
  ];


const Home = () => {
  const savedProducts = JSON.parse(localStorage.getItem("Products")) || [];
  return (
    <>
      <Hero />

      <USerCategories />

      <div className="products-container">
        <div className="section-heading">
          <div className="section-tag-row">
            <div className="section-tag"></div>
            <h2 className="section-title">New Arrivals</h2>
          </div>

          <p className="section-text">Fresh styles picked just for you</p>
        </div>

        <Row gutter={[20, 20]}>
          {savedProducts.map((product,idx) => (
            <Col xs={24} sm={12} md={8} lg={6} key={idx}>
              <Card   items={product}/>
            </Col>
          ))}
        </Row>
      </div>
      <SaleBanners />
      <PromotionalBanner />
      <Features />

     <section className="reviews-section">
  <div className="review-header">
    <span className="review-subtitle">CLIENT EXPERIENCES</span>
    <h2 className="review-title">Words From Our Patrons</h2>
  </div>

  <div className="reviews-scroll">
    {reviews.map((review) => (
      <div className="review-item" key={review.id}>
        <Reviews items={review} />
      </div>
    ))}
  </div>
</section>
    </>
  );
}


export default Home;
