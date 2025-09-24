
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductList from './components/ProductList';
import Footer from './components/Footer';

function MainApp() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
  };

  return (
    <>
      <Header cartItems={cartItems} />
      <Hero />
      <Features />
      <ProductList addToCart={addToCart} />
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MainApp />
  </React.StrictMode>
);
