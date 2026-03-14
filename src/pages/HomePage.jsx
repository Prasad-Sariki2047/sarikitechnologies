import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import FocusAreas from '@/components/FocusAreas';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const HomePage = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  return (
    <>
      <Helmet>
        <title>Sariki Technologies | Applied AI, Data Systems, and Decision Support</title>
        <meta name="description" content="Sariki Technologies builds applied AI, data systems, and decision-support tools for governance, civic tech, farm tech, operations, and education." />
      </Helmet>
      
      <Header />
      <main>
        <div id="home">
          <Hero />
        </div>
        <div id="services">
          <Services />
        </div>
        <div id="focus">
          <FocusAreas />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
