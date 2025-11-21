import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <h2 className="hero-title">Craftsmanship<br />Redefined</h2>
          <p className="hero-subtitle">Premium tailored suits, pants, and shorts for the modern gentleman</p>
          <div className="hero-buttons">
            <a href="#products" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('products'); }}>
              Explore Collection
            </a>
            <a href="#about" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>
              Our Story
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop" 
            alt="Premium Suit"
            loading="lazy"
          />
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;

