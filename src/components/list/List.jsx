import React from "react";

import "./List.css";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import { LuInstagram } from "react-icons/lu";

const List = () => {
  return (
    <div className="list">
      <div className="container">
        List
        <div className="write">
          <h2>List of Authors</h2>
        </div>
        <div className="boxes">
          <div className="box">
            <div className="images">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0THowLzEEswqT_F5sS4fZYyJez9q2ZI8XFg&s"
                alt=""
              />
            </div>
            <div className="theme">
              <h3>Floyd Miles</h3>
              <h6>Content Writer @Company</h6>
            </div>
            <div className="row">
              <div className="icons">
                <div className="icon">
                  <FaFacebook />
                </div>{" "}
                <div className="icon">
                  <FaTwitter />
                </div>{" "}
                <div className="icon">
                  <LuInstagram />
                </div>{" "}
                <div className="icon">
                  <FaLinkedin />
                </div>
              </div>
            </div>
          </div>{" "}
          <div className="box">
            <div className="images">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0THowLzEEswqT_F5sS4fZYyJez9q2ZI8XFg&s"
                alt=""
              />
            </div>
            <div className="theme">
              <h3>Floyd Miles</h3>
              <h6>Content Writer @Company</h6>
            </div>
            <div className="row">
              <div className="icons">
                <div className="icon">
                  <FaFacebook />
                </div>{" "}
                <div className="icon">
                  <FaTwitter />
                </div>{" "}
                <div className="icon">
                  <LuInstagram />
                </div>{" "}
                <div className="icon">
                  <FaLinkedin />
                </div>
              </div>
            </div>
          </div>{" "}
          <div className="box">
            <div className="images">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0THowLzEEswqT_F5sS4fZYyJez9q2ZI8XFg&s"
                alt=""
              />
            </div>
            <div className="theme">
              <h3>Floyd Miles</h3>
              <h6>Content Writer @Company</h6>
            </div>
            <div className="row">
              <div className="icons">
                <div className="icon">
                  <FaFacebook />
                </div>{" "}
                <div className="icon">
                  <FaTwitter />
                </div>{" "}
                <div className="icon">
                  <LuInstagram />
                </div>{" "}
                <div className="icon">
                  <FaLinkedin />
                </div>
              </div>
            </div>
          </div>{" "}
          <div className="box">
            <div className="images">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0THowLzEEswqT_F5sS4fZYyJez9q2ZI8XFg&s"
                alt=""
              />
            </div>
            <div className="theme">
              <h3>Floyd Miles</h3>
              <h6>Content Writer @Company</h6>
            </div>
            <div className="row">
              <div className="icons">
                <div className="icon">
                  <FaFacebook />
                </div>{" "}
                <div className="icon">
                  <FaTwitter />
                </div>{" "}
                <div className="icon">
                  <LuInstagram />
                </div>{" "}
                <div className="icon">
                  <FaLinkedin />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;
