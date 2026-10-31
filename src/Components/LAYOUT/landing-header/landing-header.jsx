import React from 'react';
import "./landing-header.css";

const Navbar = () => {
  return (
    <div id="top-bar">
      <div className="left-element">
        <span id="brand-tag">VÉLORA</span>
        <span className="divider">|</span>
        <a href="mailto:email234@gmail.com" id="email">
          ✉ &nbsp; email234@gmail.com
        </a>
        <span className="divider">|</span>
        <p id="number">
          ☎ &nbsp; 0300-2245678
        </p>
      </div>

      <div className="right-element">
        <select id="language">
          <option value="english">English</option>
          <option value="urdu">Urdu</option>
          <option value="korean">Korean</option>
          <option value="arabic">Arabic</option>
        </select>

        <select id="currency">
          <option value="usd">USD</option>
          <option value="pkr">PKR</option>
          <option value="eur">EUR</option>
        </select>

        <a href="#" className="nav-link">
          Login ♙
        </a>

        
      </div>
    </div>
  );
};
export default Navbar