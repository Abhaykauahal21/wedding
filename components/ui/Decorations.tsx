import React from 'react';

export const GaneshaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" fill="currentColor" className={className}>
    {/* Abstract Artistic Ganesha */}
    <path d="M50 20C60 20 70 28 70 40C70 55 60 65 50 65C40 65 30 55 30 40C30 28 40 20 50 20Z" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M50 20V10M30 40H15M70 40H85" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M45 45Q50 55 60 48" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="40" cy="35" r="2" fill="currentColor"/>
    <circle cx="60" cy="35" r="2" fill="currentColor"/>
    <path d="M50 65C45 75 35 80 35 85H65C65 80 55 75 50 65Z" fill="none" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export const Mandala: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor">
    <circle cx="100" cy="100" r="90" strokeWidth="1" strokeDasharray="4 4"/>
    <circle cx="100" cy="100" r="70" strokeWidth="1"/>
    <circle cx="100" cy="100" r="50" strokeWidth="2"/>
    <circle cx="100" cy="100" r="30" strokeWidth="1"/>
    <path d="M100 10 L100 190 M10 100 L190 100 M36 36 L164 164 M36 164 L164 36" strokeWidth="0.5" opacity="0.5"/>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <g key={angle} transform={`rotate(${angle} 100 100)`}>
        <path d="M100 50 Q115 30 100 10 Q85 30 100 50" strokeWidth="1" />
      </g>
    ))}
  </svg>
);

export const ArchFrame: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => (
  <div className={`relative p-8 ${className}`}>
    <svg className="absolute inset-0 w-full h-full text-royal-gold pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
       {/* Mughal Arch Shape Top */}
       <path d="M0,100 V40 Q0,0 50,15 Q100,0 100,40 V100" fill="none" stroke="currentColor" strokeWidth="0.5"/>
       <path d="M2,100 V40 Q2,2 50,17 Q98,2 98,40 V100" fill="none" stroke="currentColor" strokeWidth="0.5"/>
    </svg>
    {children}
  </div>
);

export const OrnamentalDivider: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex items-center justify-center gap-4 my-6 opacity-90 ${className}`}>
    <div className="h-[1px] w-16 md:w-32 bg-gradient-to-r from-transparent via-royal-gold to-transparent"></div>
    <div className="text-royal-gold text-2xl rotate-45">❖</div>
    <div className="h-[1px] w-16 md:w-32 bg-gradient-to-r from-transparent via-royal-gold to-transparent"></div>
  </div>
);

const FloralCornerSVG = ({ className, rotate = 0 }: { className?: string; rotate?: number }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className} 
    style={{ transform: `rotate(${rotate}deg)` }}
    fill="currentColor"
  >
    <path d="M10,10 Q50,10 50,50 Q10,50 10,10 Z" fill="none" stroke="currentColor" strokeWidth="1"/>
    {/* Simple Paisley-like shape */}
    <path d="M10,10 C30,5 60,5 90,10 C80,30 80,60 90,90" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="15" cy="15" r="3" />
    <circle cx="25" cy="12" r="2" />
    <circle cx="12" cy="25" r="2" />
    <path d="M10,10 L30,30 M10,10 L40,15 M10,10 L15,40" stroke="currentColor" strokeWidth="1"/>
    <path d="M90,10 Q70,30 50,50" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/>
    <path d="M10,90 Q30,70 50,50" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2"/>
  </svg>
);

export const CornerDecoration: React.FC = () => (
  <>
    {/* Top Left */}
    <div className="fixed top-0 left-0 w-32 h-32 md:w-48 md:h-48 pointer-events-none z-50 text-royal-gold opacity-80">
      <FloralCornerSVG className="w-full h-full" rotate={0} />
    </div>
    
    {/* Top Right */}
    <div className="fixed top-0 right-0 w-32 h-32 md:w-48 md:h-48 pointer-events-none z-50 text-royal-gold opacity-80">
      <FloralCornerSVG className="w-full h-full" rotate={90} />
    </div>
    
    {/* Bottom Right */}
    <div className="fixed bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 pointer-events-none z-50 text-royal-gold opacity-80">
      <FloralCornerSVG className="w-full h-full" rotate={180} />
    </div>
    
    {/* Bottom Left */}
    <div className="fixed bottom-0 left-0 w-32 h-32 md:w-48 md:h-48 pointer-events-none z-50 text-royal-gold opacity-80">
      <FloralCornerSVG className="w-full h-full" rotate={270} />
    </div>
    
    {/* Border Frame */}
    <div className="fixed inset-2 md:inset-4 border border-royal-gold/30 pointer-events-none z-40 rounded-xl"></div>
    <div className="fixed inset-3 md:inset-5 border border-royal-gold/10 pointer-events-none z-40 rounded-lg"></div>
  </>
);