import React from "react";

import "./Category.css";

const Category = () => {
  return (
    <div className="category">
      <div className="container">
        Category
        <div className="write">
          <h2>List of Authors</h2>
        </div>
        <div className="cards">
          <div className="card">
            <div className="image">
              <img src="/imgs/Icon.png" alt="" />
            </div>
            <h2>Business</h2>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
          </div>{" "}
          <div className="card">
            <div className="image">
              <img src="/imgs/Icon.png" alt="" />
            </div>
            <h2>Business</h2>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
          </div>{" "}
          <div className="card">
            <div className="image">
              <img src="/imgs/Icon.png" alt="" />
            </div>
            <h2>Business</h2>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
          </div>{" "}
          <div className="card">
            <div className="image">
              <img src="/imgs/Icon.png" alt="" />
            </div>
            <h2>Business</h2>
            <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
