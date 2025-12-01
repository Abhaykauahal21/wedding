import React from 'react';
import { motion } from 'framer-motion';
import { Mandala } from './ui/Decorations';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center text-center overflow-hidden bg-royal-cream">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
         {/* Massive Spinning Mandala */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] md:w-[80vw] md:h-[80vw] opacity-[0.07] text-royal-maroon animate-spin-slow">
            <Mandala className="w-full h-full" />
         </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="z-10 flex flex-col items-center gap-2 md:gap-4 px-6 py-12 relative mb-20 md:mb-0"
      >
        {/* Main Invite Card Container */}
        <div className="relative p-8 md:p-16 border-double border-4 border-royal-gold/40 bg-white/80 backdrop-blur-sm shadow-2xl max-w-2xl w-full rounded-t-[200px] rounded-b-lg">
            
            {/* Top Ganesha Image */}
            <div className="flex justify-center mb-8">
                <img 
                    src="https://tse2.mm.bing.net/th/id/OIP.Qw6hywUDwClKZ4_9lTV6TQHaHa?pid=ImgDet&w=206&h=206&c=7&dpr=1.1&o=7&rm=3" 
                    alt="Lord Ganesha" 
                    className="w-24 h-24 md:w-32 md:h-32 object-contain opacity-90 drop-shadow-sm mix-blend-multiply" 
                />
            </div>

            <p className="font-serif tracking-[0.3em] text-royal-gold-dark uppercase text-xs md:text-sm font-semibold mb-6">
              The Wedding Celebration of
            </p>

            <div className="flex flex-col items-center justify-center gap-2">
                <h1 className="font-script text-7xl md:text-9xl text-royal-maroon leading-none">
                Sumit
                </h1>
                <span className="font-serif text-2xl md:text-3xl text-royal-gold italic">&</span>
                <h1 className="font-script text-7xl md:text-9xl text-royal-maroon leading-none">
                Tanushka
                </h1>
            </div>

            <div className="mt-10 flex flex-col items-center gap-3">
              <div className="flex items-center gap-4 w-full justify-center">
                 <div className="h-[1px] w-12 bg-royal-gold"></div>
                 <div className="w-2 h-2 rotate-45 bg-royal-maroon"></div>
                 <div className="h-[1px] w-12 bg-royal-gold"></div>
              </div>
              
              <p className="font-serif text-2xl md:text-4xl text-royal-green font-bold">
                11 . 12 . 2025
              </p>
              <p className="font-serif text-lg md:text-xl text-gray-600 uppercase tracking-widest">
                Thursday, Agra, Uttar Pradesh
              </p>
            </div>
            
            {/* Monogram */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-royal-maroon rounded-full flex items-center justify-center border-4 border-white shadow-lg z-20">
                <span className="font-script text-2xl text-royal-gold pt-1">S&T</span>
            </div>
        </div>
      </motion.div>

      {/* Hanging Lanterns - More Subtle */}
      <div className="absolute top-0 left-[10%] w-[2px] h-32 md:h-48 bg-royal-gold/50">
        <div className="absolute bottom-0 -left-3 w-8 h-10 bg-royal-maroon/10 rounded-full border border-royal-gold animate-float"></div>
      </div>
      <div className="absolute top-0 right-[10%] w-[2px] h-40 md:h-64 bg-royal-gold/50">
        <div className="absolute bottom-0 -left-3 w-8 h-10 bg-royal-maroon/10 rounded-full border border-royal-gold animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Band Baja Barat Animation */}
      <div className="absolute bottom-0 w-full overflow-hidden pointer-events-none z-0 h-32 md:h-48">
          <div className="w-full h-full flex items-end animate-marquee whitespace-nowrap opacity-90">
             <img 
                 src="https://th.bing.com/th/id/R.946b21efcd7c17e336be8a37a1db4fed?rik=ydVsco0gnGfKMw&riu=http%3a%2f%2fwww.shreedharcards.in%2fApp_Themes%2fdefault%2fImages%2findex_44.gif&ehk=7g%2fiC1aJCf3lexDtb5XR6wuownyaB5%2fZ%2bk%2bSLqXD2m8%3d&risl=&pid=ImgRaw&r=0" 
                 alt="Band Baja Barat" 
                 className="h-24 md:h-40 w-auto object-contain max-w-none mix-blend-multiply"
             />
             {/* Duplicate to create continuous flow if needed, though marquee usually handles reset */}
          </div>
      </div>

    </section>
  );
};

export default Hero;