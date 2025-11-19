import React from "react";
import "./Section.css";
import { FaAngleRight } from "react-icons/fa";

const Section = () => {
  return (
    <div className="section">
      <div className="container">
        <div className="writes">
          <div className="write">
            <h3>Featured Post</h3>
          </div>
          <div className="write">
            <h3>All Posts</h3>
          </div>{" "}
          <div className="write">
            <h3>View All</h3>
          </div>
        </div>

        <div className="cards">
          <div className="card">
            <img
              src="https://client-first-pied.vercel.app/img/oquyla.jpg"
              alt=""
            />

            <h4>
              <span>By John Doe l May 23, 2022</span>
            </h4>

            <h2>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </h2>

            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident.
            </p>

            <div className="btn">
              <button>
                Read More <FaAngleRight />
              </button>
            </div>
          </div>

          <div className="rows">
            <div className="row">
              <h5>By John Deo l Aug 23, 2021 </h5>
              <h2>
                8 Figma design systems that you can download for free today.
              </h2>
            </div>{" "}
            <div className="row">
              <h5>By John Deo l Aug 23, 2021 </h5>
              <h2>
                8 Figma design systems that you can download for free today.
              </h2>
            </div>{" "}
            <div className="row">
              <h5>By John Deo l Aug 23, 2021 </h5>
              <h2>
                8 Figma design systems that you can download for free today.
              </h2>
            </div>{" "}
            <div className="row">
              <h5>By John Deo l Aug 23, 2021 </h5>
              <h2>
                8 Figma design systems that you can download for free today.
              </h2>
            </div>
          </div>
        </div>
      </div>
      Section
    </div>
  );
};

export default Section;
