import React from "react";
import Slider from "../components/Slider";
import OrganizationSlider from "../components/OrganizationSlider";
import TestimonialsSection from "../components/TestimonialsSection";

const Home = () => {
  return (
    <div>

      <Slider></Slider>
      <OrganizationSlider/>
      {/* ServicesSection 
      NewsSection
      */}
      <TestimonialsSection></TestimonialsSection>
      {/* FAQSection */}

      {/* 
      
       <Slider/>
                  <OrganizationSlider/>
                  <ServicesSection/>
                  </>
                  <TestimonialsSection/>
                  <FAQSection/>
      
      
      
      */}
    </div>
  );
};

export default Home;
