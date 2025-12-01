import React, { useEffect } from 'react';
import Hero from './components/Hero';
import FamilyInvite from './components/FamilyInvite';
import Timeline from './components/Timeline';
import Venue from './components/Venue';
import Countdown from './components/Countdown';
import RSVP from './components/RSVP';
import Footer from './components/Footer';
import { CornerDecoration } from './components/ui/Decorations';

const App: React.FC = () => {
  
  // Petal falling effect logic
  useEffect(() => {
    const createPetal = () => {
      const petal = document.createElement('div');
      petal.className = 'fixed pointer-events-none z-50 w-4 h-4 bg-royal-pink/60 rounded-full animate-petal-fall';
      petal.style.left = Math.random() * 100 + 'vw';
      petal.style.animationDuration = Math.random() * 5 + 5 + 's';
      petal.style.width = Math.random() * 10 + 5 + 'px';
      petal.style.height = petal.style.width;
      
      // Random shape using border radius
      const r1 = Math.floor(Math.random() * 100);
      const r2 = Math.floor(Math.random() * 100);
      const r3 = Math.floor(Math.random() * 100);
      const r4 = Math.floor(Math.random() * 100);
      petal.style.borderRadius = `${r1}% ${r2}% ${r3}% ${r4}%`;

      document.body.appendChild(petal);

      setTimeout(() => {
        petal.remove();
      }, 10000);
    };

    const interval = setInterval(createPetal, 2000); // Create petal every 2s
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-royal-cream text-gray-800 antialiased overflow-hidden relative">
      {/* Global Fixed Corner Decorations for that 'Card' feel on large screens */}
      <div className="hidden md:block">
        <CornerDecoration />
      </div>

      {/* For mobile, we might want smaller corners or just top/bottom */}
      <div className="md:hidden fixed inset-0 pointer-events-none z-50 border-[6px] border-double border-royal-gold/20"></div>

      <Hero />
      <FamilyInvite />
      <Timeline />
      <Venue />
      <Countdown />
      <RSVP />
      <Footer />
    </main>
  );
};

export default App;