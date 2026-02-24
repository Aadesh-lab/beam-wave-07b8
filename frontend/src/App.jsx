import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/home';
import Features from '@pages/features';
import Pricing from '@pages/pricing';
import About from '@pages/about';
import Contact from '@pages/contact';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Features />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}