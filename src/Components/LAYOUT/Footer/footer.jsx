import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column brand-column">
          <h1 className="footer-logo">
            VÉLORA
          </h1>

          <form className="search">
            <input
              type="email"
              placeholder="Enter Email Address"
            />
            <button type="submit">Sign Up</button>
          </form>

          <div className="contact-info">
            <p>Contact Info</p>
            <p>
              17 Princes Road, London, Greater London NW1 8JR, UK
            </p>
          </div>
        </div>

        <div className="footer-column">
          <h3>Categories</h3>
          <ul>
            <li><a href="#">Laptops &amp; Computers</a></li>
            <li><a href="#">Cameras &amp; Photography</a></li>
            <li><a href="#">Smart Phones &amp; Tablets</a></li>
            <li><a href="#">Video Games &amp; Consoles</a></li>
            <li><a href="#">Waterproof Headphones</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Customer Care</h3>
          <ul>
            <li><a href="#">My Account</a></li>
            <li><a href="#">Discount</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Order History</a></li>
            <li><a href="#">Order Tracking</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Pages</h3>
          <ul>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Browse the Shop</a></li>
            <li><a href="#">Category</a></li>
            <li><a href="#">Pre-Built Pages</a></li>
            <li><a href="#">Visual Composer Elements</a></li>
            <li><a href="#">WooCommerce Pages</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="bottom-container">
          <p>© VÉLORA - All Rights Reserved</p>

          <div className="social-icons">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="Twitter">♥</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
