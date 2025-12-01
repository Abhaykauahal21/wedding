import React, { useState, useEffect } from 'react';
import SectionWrapper from './ui/SectionWrapper';

const Countdown: React.FC = () => {
  // Target: Dec 11, 2025
  const targetDate = new Date("2025-12-11T00:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <SectionWrapper id="countdown" className="bg-royal-maroon text-royal-cream text-center py-24">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')]"></div>
      
      <div className="relative z-10">
        <h3 className="font-serif text-2xl md:text-3xl italic mb-10">We cannot wait to celebrate with you!</h3>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Minutes', value: timeLeft.minutes },
            { label: 'Seconds', value: timeLeft.seconds },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <div className="w-20 h-20 md:w-28 md:h-28 border-2 border-royal-gold rounded-full flex items-center justify-center bg-royal-maroon/50 backdrop-blur-sm shadow-[0_0_15px_rgba(197,160,89,0.3)]">
                <span className="font-title text-3xl md:text-5xl text-white">{item.value}</span>
              </div>
              <span className="mt-4 font-serif text-royal-gold uppercase tracking-widest text-sm">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Countdown;