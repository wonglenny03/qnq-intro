import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Features from '../components/Features';
import ProcessFlow from '../components/ProcessFlow';
import ValueProps from '../components/ValueProps';
import TechStack from '../components/TechStack';
import Demo from '../components/Demo';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <About />
        <Features />
        <ProcessFlow />
        <TechStack />
        <Demo />
      </main>
      <Footer />
    </div>
  );
}


