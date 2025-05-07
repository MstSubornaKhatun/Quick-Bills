import React from "react";
import Slider from "../components/Slider";
import OrganizationSlider from "../components/OrganizationSlider";
import TestimonialsSection from "../components/TestimonialsSection";
import WhyChoose from "../components/WhyChoose";

const Home = () => {
  return (
    <div>

      <Slider></Slider>
      <WhyChoose/>
      
      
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
      <OrganizationSlider/>
    </div>
  );
};

export default Home;
