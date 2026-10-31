
import React from "react";
import {
  CarOutlined,
  CustomerServiceOutlined,
  SafetyCertificateOutlined,
  SyncOutlined,
} from "@ant-design/icons";
import "./feature.css";

const Features = () => {
  return (
    <section className="features-section">

      <div className="feature-item">
        <div className="feature-icon">
          <CarOutlined />
        </div>

        <div className="feature-content">
          <h3>Free Shipping</h3>
          <p>Free delivery on orders over $100</p>
        </div>
      </div>

      <div className="feature-item">
        <div className="feature-icon">
          <CustomerServiceOutlined />
        </div>

        <div className="feature-content">
          <h3>24/7 Support</h3>
          <p>We're always here to help you</p>
        </div>
      </div>

      <div className="feature-item">
        <div className="feature-icon">
          <SafetyCertificateOutlined />
        </div>

        <div className="feature-content">
          <h3>Secure Payment</h3>
          <p>100% secure payment methods</p>
        </div>
      </div>

      <div className="feature-item">
        <div className="feature-icon">
          <SyncOutlined />
        </div>

        <div className="feature-content">
          <h3>Easy Returns</h3>
          <p>Simple and hassle-free returns</p>
        </div>
      </div>

    </section>
  );
};

export default Features
