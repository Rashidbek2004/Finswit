import React from "react";

import "./Hero.css";
import { FaAngleRight } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="hero">
      <div className="container">
        <div className="info">
          <h4>
            <span>Posted on</span> startup
          </h4>
          <h1>Step-by-step guide to choosing great font pairs</h1>
          <div className="spans">
            <h6>
              By <span>James West</span> | May 23, 2022{" "}
            </h6>
          </div>

          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident.
          </p>
          <div className="heroBtn">
            <button>
              Read More
              <FaAngleRight className="red" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
