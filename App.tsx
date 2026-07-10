import React, { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import FreelancePricing from './components/FreelancePricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

import ParticlesBackground from './components/ParticlesBackground';
import CustomCursor from './components/CustomCursor';
import InteractiveTerminal from './components/InteractiveTerminal';
import MagneticFloaters from './components/MagneticFloaters';

const App: React.FC = () => {
  const contactRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcut to scroll to contact section (Ctrl+K / Cmd+K)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        contactRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030303] text-gray-200 overflow-x-hidden transition-opacity duration-1000 opacity-100">
      
      {/* Subtle nodes/mesh grid background */}
      <ParticlesBackground />

      {/* Magnetic floating dots — decorative background layer */}
      <MagneticFloaters />

      {/* Interactive Dual-Stage Spring Cursor */}
      <CustomCursor />

      {/* Clean glassmorphic top navigation */}
      <Header />

      <main className="px-6 sm:px-12 md:px-24">
        
        {/* 1. Hero Landing */}
        <Hero />

        {/* 2. About Identity Section */}
        <About />

        {/* 3. Tech stack/Skills Matrix */}
        <Skills />

        {/* 4. Interactive Terminal — placed after skills for natural flow */}
        <div className="py-16 max-w-5xl mx-auto px-6">
          <InteractiveTerminal />
        </div>

        {/* 5. Showcase Projects */}
        <Projects />

        {/* 6. Dynamic Career/Education Timeline */}
        <Experience />

        {/* 7. Certificates & Credentials */}
        <Certificates />

        {/* 8. Freelance Services — pricing & hire CTA */}
        <FreelancePricing />

        {/* 9. Contact Form Section */}
        <div ref={contactRef}>
          <Contact />
        </div>

      </main>

      {/* Footer details */}
      <Footer />

    </div>
  );
};

export default App;