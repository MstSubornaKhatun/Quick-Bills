import React from "react";
import Slider from "../components/Slider";
import OrganizationSlider from "../components/OrganizationSlider";
import WhyChoose from "../components/WhyChoose";
import ServicesSection from "../components/ServicesSection";
import NewsSection from "../components/NewsSection";
import FAQSection from "../components/FAQSection";

const Home = () => {
  return (
    <div>

      <Slider></Slider>
      <WhyChoose/>
      
      <ServicesSection/>
        <NewsSection/>
       <OrganizationSlider/>
       <FAQSection/>
    
      
     
     
    </div>
  );
};

export default Home;
