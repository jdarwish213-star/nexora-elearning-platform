import { useCallback, useState } from "react";

import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import FeaturedCourses from "../components/home/FeaturedCourses";
import WhyNexora from "../components/home/WhyNexora";
import CTA from "../components/home/CTA";
import Footer from "../components/Layout/Footer";

const Home = () => {
  

  return (
    <>
     
      <Hero />
    <Categories/>
    <FeaturedCourses/>
    <WhyNexora/>
    <CTA/>
    <Footer/>
    </>
  );
};

export default Home;