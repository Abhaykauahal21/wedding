import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-royal-maroon text-royal-gold py-16 relative overflow-hidden text-center">
      {/* Texture */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <h2 className="font-script text-5xl md:text-6xl mb-6">Sumit & Tanushka</h2>
        
        <div className="flex justify-center items-center gap-4 mb-8 text-royal-cream/60 text-sm tracking-widest uppercase">
            <span>Agra</span>
            <span>•</span>
            <span>2025</span>
            <span>•</span>
            <span>Forever</span>
        </div>
        
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-royal-gold/50 to-transparent mb-8"></div>

        <p className="font-serif text-royal-cream/60 mb-2">
           Mahavir Nagar, Radhey Wali Gali No. 15, Jagner Road, Agra-282001
        </p>
        <p className="font-serif italic text-royal-cream/40 text-xs">
          Made with ❤️ by the Tomar Family
        </p>
      </div>
    </footer>
  );
};

export default Footer;