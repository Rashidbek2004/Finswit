import React from "react";

import "./Footer.css";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="footer">
      <div className="container">
        <div className="row">
          <div className="footerLogo">
            <img src="/imgs/Logo (1).png" alt="" />
          </div>

          <ul className="links">
            <li>
              <a href="">Home</a>
            </li>{" "}
            <li>
              <a href="">Home</a>
            </li>{" "}
            <li>
              <a href="">Home</a>
            </li>{" "}
            <li>
              <a href="">Home</a>
            </li>{" "}
            <li>
              <a href="">Home</a>
            </li>
          </ul>
        </div>

        <div className="cards">
          <div className="write">
            <h1>Subscribe to our news letter to get latest updates and news</h1>
          </div>
          <form action="">
            <input type="text" placeholder="Enter Your Email" />
            <button>Subscribe</button>
          </form>
        </div>

        <div className="footerIcons">
          <div className="fintown1">
            <h4>Finstreet 118 2561 Fintown</h4>
            <h5>Hello@finsweet.com 020 7993 2905</h5>
          </div>
          <div className="fintown">
            <div className="footerIcon">
              <FaFacebook />
            </div>{" "}
            <div className="footerIcon">
              <FaTwitter />
            </div>{" "}
            <div className="footerIcon">
              <FaInstagram />
            </div>{" "}
            <div className="footerIcon">
              <FaLinkedin />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
