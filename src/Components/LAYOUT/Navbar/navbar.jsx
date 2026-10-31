

import React from "react";
import "./navbar.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";

const Nav = () => {
  return (
    <div id="top-bar">

      {/* LEFT SIDE */}
      <div className="left-element">
        <span>
          ✨ Premium Quality & free express delivery - 50% OFF!
        </span>
      </div>

      {/* RIGHT SIDE */}
      <div className="right-element">

        <a href="mailto:email234@gmail.com" id="email">
          <FontAwesomeIcon icon={faEnvelope} />
          &nbsp; email234@gmail.com
        </a>

        <span className="divider">|</span>

        <p id="number">
          <FontAwesomeIcon icon={faPhone} />
          &nbsp; 0300-2245678
        </p>

      </div>
    </div>
  );
};

export default Nav;

