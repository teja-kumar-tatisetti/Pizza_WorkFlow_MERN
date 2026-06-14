import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedPizzas from '../components/home/FeaturedPizzas';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <FeaturedPizzas />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
};

export default HomePage;
