import React from 'react';
import { SEO } from '../components/SEO';
import Hero from '../components/Hero';
import TrustIndicators from '../components/TrustIndicators';
import ProductCategories from '../components/ProductCategories';
import WhyChooseUs from '../components/WhyChooseUs';
import FeaturedProducts from '../components/FeaturedProducts';
import Testimonials from '../components/Testimonials';

const Home = () => {
  return (
    <>
      <SEO />
      <Hero />
      <TrustIndicators />
      <ProductCategories />
      <WhyChooseUs />
      <FeaturedProducts />
      <Testimonials />
    </>
  );
};

export default Home;
