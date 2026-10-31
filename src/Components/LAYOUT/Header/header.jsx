import React from "react";
import "./header.css";
import { Link} from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faMagnifyingGlass,
  faHeart,
  faCartShopping,
  faUser
} from "@fortawesome/free-solid-svg-icons";
import {  message } from 'antd';



const Header = () => {

  const Token = localStorage.getItem("Token");

  const handleLogout = () => {
   message.success("Logout successfully");
    localStorage.removeItem("Token");   
    window.location.href = "/home";                
  };
  return  (
    <header className="navbar">

     
      <h3 className="logo">VÉLORA</h3>

    
      <nav className="nav-links">
        <Link to="/home">HOME</Link>
        <Link to="/collection">Collections</Link>
        <Link to="/deals">Deals</Link>
        <Link to="/contact">CONTACT</Link>
      </nav>

    
      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
        />

        <button type="button">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
      </div>

     
      <select className="language">
        <option>ENG</option>
        <option>UR</option>
        <option>AR</option>
        <option>KR</option>
      </select>

{
Token ? ( <div onClick={handleLogout} className="login">
        <FontAwesomeIcon icon={faUser} />
        &nbsp; logout 
      </div>):(

        <Link to="/" className="login">
        <FontAwesomeIcon icon={faUser} />
        &nbsp; login
      </Link>)
}
     

      <Link to="/wishlist" className="wishlist">
        <FontAwesomeIcon icon={faHeart} />
      </Link>

      
      <Link to="/add-to-cart" className="cart">
        <FontAwesomeIcon icon={faCartShopping} />
        <span>0</span>
      </Link>

    </header>
  );
};

export default Header;