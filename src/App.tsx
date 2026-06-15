import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuShowcase } from './components/MenuShowcase';
import { HowToOrder } from './components/HowToOrder';
import { LocationHours } from './components/LocationHours';
import { WhatsAppCTA } from './components/WhatsAppCTA';
import { Footer } from './components/Footer';

function App() {
  useEffect(() => {
    // Set document language
    document.documentElement.lang = 'en';

    // Intersection Observer for reveal animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    // Observe all sections with data-reveal attribute
    const sections = document.querySelectorAll('[data-reveal]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-Background text-Text">
      <Header />
      <main>
        <HeroSection />
        <MenuShowcase />
        <HowToOrder />
        <LocationHours />
        <WhatsAppCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
