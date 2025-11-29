import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import ProcessFlow from './components/ProcessFlow';
import ValueProps from './components/ValueProps';
import TechStack from './components/TechStack';
import Demo from './components/Demo';
// import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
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
        {/* <Contact /> */}
      </main>
      <Footer />
    </div>
  );
};

export default App;