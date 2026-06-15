import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Diferenciais from './components/Diferenciais';
import Depoimentos from './components/Depoimentos';
import ContactFooter from './components/ContactFooter';
import ParticleBackground from './components/ParticleBackground';
import Cursor from './components/Cursor';

export default function App() {
  return (
    <div className="relative min-h-screen bg-brand-creme text-brand-brown-soft antialiased selection:bg-brand-pink-premium selection:text-white">
      {/* Premium responsive Custom Cursor (hides on mobile) */}
      <Cursor />

      {/* Floating Gentle Bubbles & Sparkle Particles */}
      <ParticleBackground />

      {/* Hero Header Section */}
      <Hero />

      {/* Story & Atelier Concept ("Sobre") */}
      <About />

      {/* Interactive Products Collection ("Vitrine/Cardápio") */}
      <Products />

      {/* Highlight Elements ("Diferenciais") */}
      <Diferenciais />

      {/* Google Reviews & Slider Carousels ("Depoimentos") */}
      <Depoimentos />

      {/* CTA Climax & Footer details */}
      <ContactFooter />
    </div>
  );
}

