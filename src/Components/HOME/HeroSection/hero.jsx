import React, { useEffect, useState } from 'react';
import './hero.css';

import heroImg from "../../../assets/hero.jpg";
import heroImg1 from "../../../assets/hero1.png";
import heroImg2 from "../../../assets/new-arrivals.jpg";
import PrimaryBtn from '../../UI/Primary-btn/PrimaryBtn';
import { Link } from 'react-router-dom';
import SecondaryBtn from '../../UI/Secondary-btn/SecondaryBtn';

const Hero = () => {
  const slides = [
    {
      img: heroImg,
      heading: 'Elegance in Every Detail',
      description: 'Discover timeless luxury pieces crafted with precision, designed to redefine your everyday style.',
    },
    {
      img: heroImg1,
      heading: 'New Season Collection',
      description: 'Explore our latest collection made for modern and elegant everyday looks.',
    },
    {
      img: heroImg2,
      heading: 'Style That Defines You',
      description: 'Find beautiful pieces that bring confidence and elegance to your wardrobe.',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <div
      className="hero-container"
      style={{
        backgroundImage: `url(${slide.img})`,
        transition: 'background-image 0.5s ease-in-out', 
      }}
    >
      <div className="hero-content">
        <div className="hero-text-box">
          <span className="sub-heading">NEW COLLECTION 2026</span>
          <h1 className="main-title">{slide.heading}</h1>
          <p className="description">{slide.description}</p>
          <div className="cta-group">

            <Link to="/collection">
         <PrimaryBtn name={"Shop Collection"}/></Link>
         <Link to="/deals">

        
          <SecondaryBtn name={"Explore Lookbook"}/></Link>
          
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;