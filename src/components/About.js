import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">Our Heritage</h2>
            <p>
              For over three decades, Empire Menswear has been synonymous with excellence in men's tailoring. 
              Founded in 1990, our brand has grown from a small bespoke tailoring shop to a renowned menswear 
              destination, serving over 50,000 satisfied customers worldwide. Our master craftsmen combine 
              traditional techniques passed down through generations with contemporary design innovations to 
              create suits, pants, and shorts that are both timeless and modern.
            </p>
            <p>
              Every piece in our collection is meticulously crafted by skilled artisans who take pride in 
              their work. Our tailoring process involves over 200 individual steps, ensuring the perfect fit 
              and exceptional quality that our clients have come to expect. We source only the finest fabrics 
              from renowned mills across Europe, including Italy, England, and Scotland, guaranteeing durability, 
              elegance, and luxury in every garment.
            </p>
            <p>
              Our commitment to quality extends beyond materials and craftsmanship. We offer comprehensive 
              fitting services, ensuring each garment is tailored to perfection. Our expert stylists work 
              with clients to understand their needs, lifestyle, and personal style preferences, creating 
              a truly personalized experience.
            </p>
            <p>
              From our premium suits for formal occasions to our comfortable pants and stylish shorts for 
              everyday wear, we offer a complete range of menswear that caters to the modern gentleman's 
              every need. Our collection includes over 40 carefully curated pieces, each designed to meet 
              the highest standards of quality, style, and comfort.
            </p>
            <p>
              At Empire Menswear, we believe that great style is about more than just clothing—it's about 
              confidence, elegance, and expressing your best self. Whether you're attending a board meeting, 
              a wedding, or a casual weekend gathering, we have the perfect piece to help you look and feel 
              your absolute best.
            </p>
            <div className="stats">
              <div className="stat-item">
                <h3>30+</h3>
                <p>Years of Excellence</p>
              </div>
              <div className="stat-item">
                <h3>50K+</h3>
                <p>Happy Clients</p>
              </div>
              <div className="stat-item">
                <h3>100%</h3>
                <p>Satisfaction</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&h=1000&fit=crop" 
              alt="Tailoring Workshop"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

