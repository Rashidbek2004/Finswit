import React from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <nav>
      <div className="container">
        <div className="logo">
          <img src="/imgs/Logo.png" alt="" />
        </div>

        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li>
            <NavLink to="/Blog">Blog</NavLink>
          </li>

          <li>
            <NavLink to="/AboutUs">AboutUs</NavLink>
          </li>

          <li>
            <NavLink to="/contactUs">ContactUs</NavLink>
          </li>
          <button>Subscribe</button>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
