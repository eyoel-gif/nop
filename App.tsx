
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FarmDetails from './components/FarmDetails';
import Products from './components/Products';
import GeminiExpert from './components/GeminiExpert';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar isScrolled={isScrolled} />
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="about" className="py-20 bg-white">
          <About />
        </section>

        <section id="farm" className="py-20 bg-nopCream">
          <FarmDetails />
        </section>

        <section id="products" className="py-20 bg-white">
          <Products />
        </section>

        <section id="expert" className="py-20 bg-nopGreenDark text-white">
          <GeminiExpert />
        </section>

        <section id="contact" className="py-20 bg-nopCream">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
