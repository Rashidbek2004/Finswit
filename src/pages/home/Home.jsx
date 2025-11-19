import React from "react";
import Navbar from "../../components/navbar/Navbar";
import Hero from "../../components/hero/Hero";
import Section from "../../components/section/Section";
import Category from "../../components/category/Category";
import List from "../../components/list/List";
import Logotiv from "../../components/logotiv/Logotiv";
import Join from "../../components/join/Join";
import Footer from "../../components/footer/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <Section />
      <Category/>
      <List/>
      <Logotiv/>
      <Join/>
    </>
  );
};

export default Home;
