import React from "react";
import Slider from "../components/Slider";
import OrganizationSlider from "../components/OrganizationSlider";
import WhyChoose from "../components/WhyChoose";
import ServicesSection from "../components/ServicesSection";
import NewsSection from "../components/NewsSection";

const Home = () => {
  return (
    <div>

      <Slider></Slider>
      <WhyChoose/>
      
      <ServicesSection/>
        <NewsSection/>
       <OrganizationSlider/>
    
      
     
     
    </div>
  );
};

export default Home;
