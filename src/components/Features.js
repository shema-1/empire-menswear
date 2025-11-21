import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <section className="features">
      <div className="container">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✂️</div>
            <h3>Expert Tailoring</h3>
            <p>Handcrafted with precision and attention to detail</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎩</div>
            <h3>Premium Fabrics</h3>
            <p>Only the finest materials from around the world</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Timeless Style</h3>
            <p>Classic designs that never go out of fashion</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;

