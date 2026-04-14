import React from 'react';
import { SEO } from '../components/SEO';
import Contact from '../components/Contact';

const ContactPage = () => {
  return (
    <>
      <SEO 
        title="Contact Us - Sri Vidya Enterprises" 
        description="Get in touch with Sri Vidya Enterprises for all your educational equipment needs in Telangana."
      />
      <div className="pt-28 md:pt-32">
        <Contact />
      </div>
    </>
  );
};

export default ContactPage;
