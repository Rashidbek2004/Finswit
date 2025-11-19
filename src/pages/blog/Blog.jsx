import React from "react";
import "./Blog.css";
import Post from "../../components/post/Post";
import Category from "../../components/category/Category";
import Join from "../../components/join/Join";

const Blog = () => {
  return (
    <div className="blog">
      <div className="container">
        <div className="row">
          <div className="blogInfo">
            <h4>Featured Post</h4>
            <h1>Step-by-step guide to choosing great font pairs</h1>
            <span>By John Doe l May 23, 2022 </span>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident.
            </p>
            <div className="blogBtn">
              <button>Read More </button>
            </div>
          </div>
          <div className="blogImage">
            <img
              src="https://edkt.net/291blogpost/07-1556348061388.jpg"
              alt=""
            />
          </div>
        </div>
      </div>

      <div className="post">
        <div className="container">
          <div className="write">
            <h1>All posts</h1>
          </div>
          <div className="postCards">
            <div className="postImage">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPyeaZOYNkCnRcu7JfCxls9r6RkmDxFEelsg&s"
                alt=""
              />
            </div>
            <div className="postWrite">
              <h6>Startup</h6>
              <h2>Design tips for designers that cover everything you need</h2>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
            </div>
          </div>{" "}
          <div className="postCards">
            <div className="postImage">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPyeaZOYNkCnRcu7JfCxls9r6RkmDxFEelsg&s"
                alt=""
              />
            </div>
            <div className="postWrite">
              <h6>Startup</h6>
              <h2>Design tips for designers that cover everything you need</h2>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
            </div>
          </div>{" "}
          <div className="postCards">
            <div className="postImage">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPyeaZOYNkCnRcu7JfCxls9r6RkmDxFEelsg&s"
                alt=""
              />
            </div>
            <div className="postWrite">
              <h6>Startup</h6>
              <h2>Design tips for designers that cover everything you need</h2>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
            </div>
          </div>{" "}
          <div className="postCards">
            <div className="postImage">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPyeaZOYNkCnRcu7JfCxls9r6RkmDxFEelsg&s"
                alt=""
              />
            </div>
            <div className="postWrite">
              <h6>Startup</h6>
              <h2>Design tips for designers that cover everything you need</h2>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
            </div>
          </div>{" "}
          <div className="postCards">
            <div className="postImage">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPyeaZOYNkCnRcu7JfCxls9r6RkmDxFEelsg&s"
                alt=""
              />
            </div>
            <div className="postWrite">
              <h6>Startup</h6>
              <h2>Design tips for designers that cover everything you need</h2>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Category />
      <Join />
    </div>
  );
};

export default Blog;
