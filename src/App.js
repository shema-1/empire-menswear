import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="App">
        <Navbar />
        <Hero />
        <Features />
        <Products />
        <About />
        <Contact />
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;

