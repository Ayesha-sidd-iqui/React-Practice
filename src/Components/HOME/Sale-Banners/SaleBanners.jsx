import React from "react";
import "./SaleBanners.css";

import summerSale from "../../../assets/summer-sale.jpg";
import newArrivals from "../../../assets/new-arrivals.jpg";
import PrimaryBtn from "../../UI/Primary-btn/PrimaryBtn";
import { Link } from "react-router-dom";

const SaleBanners = () => {
  return (
    <section className="hero-banners">
      <div
        className="hero-banner"
        style={{ backgroundImage: `url(${summerSale})` }}
      >
        <div className="banner-content">
          <p className="banner-small-text">SUMMER SALE</p>

          <h2>
            Up to 50% Off</h2>                                                                       
          

          <p className="banner-description">On selected items</p>
          <Link to="/deals">
            <PrimaryBtn name={"Shop Now"} style={{ width: "80%" }} />
          </Link>
        </div>
      </div>

      <div
        className="hero-banner"
        style={{ backgroundImage: `url(${newArrivals})` }}
      >
        <div className="banner-content">
          <p className="banner-small-text">NEW ARRIVALS</p>

          <h2>
            Discover The
            <br />
            Latest Trends
          </h2>

          <p className="banner-description">Explore our latest collection</p>
          <Link to="/collection">
            <PrimaryBtn name={"Explore Now"} style={{ width: "80%" }} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SaleBanners;
