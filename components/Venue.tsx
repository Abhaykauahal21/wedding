import React from 'react';
import SectionWrapper from './ui/SectionWrapper';
import { OrnamentalDivider } from './ui/Decorations';

const Venue: React.FC = () => {
  return (
    <SectionWrapper id="venue" className="bg-royal-cream-dark py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
            <h2 className="font-script text-6xl text-royal-maroon">The Royal Venue</h2>
            <OrnamentalDivider />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 relative gap-8 lg:gap-0">
            {/* Map Container - Pointing to Ram Shri Garden */}
            <div className="h-[500px] w-full shadow-2xl z-0 relative lg:translate-x-12 border-8 border-white rounded-lg overflow-hidden">
                 <iframe 
                    src="https://maps.google.com/maps?q=27.1476678,77.9767721&z=15&output=embed"
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Venue Map"
                    className="grayscale hover:grayscale-0 transition-all duration-700"
                ></iframe>
            </div>

            {/* Info Card - Overlapping */}
            <div className="lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:right-0 lg:w-[45%] z-10 mt-8 lg:mt-0 px-4 lg:px-0">
                <div className="bg-royal-green text-royal-cream p-10 md:p-12 shadow-2xl relative overflow-hidden rounded-sm border-2 border-royal-gold/30">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
                    
                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-4">
                           <div className="h-[1px] w-12 bg-royal-gold"></div>
                           <h3 className="font-title text-4xl text-royal-gold whitespace-nowrap">Ram Shree Garden</h3>
                           <div className="h-[1px] w-full bg-royal-gold"></div>
                        </div>
                        
                        <p className="font-serif text-lg text-royal-cream/90 mb-8 leading-relaxed italic">
                            "A grand celebration awaits at the beautiful Ram Shree Garden. 
                            Join us for an evening of tradition, feast, and joy under the stars."
                        </p>
                        
                        <div className="space-y-6 font-serif text-royal-cream/80 text-sm tracking-wide border-l-2 border-royal-gold/50 pl-6">
                            <div className="flex flex-col">
                                <span className="text-royal-gold font-bold uppercase tracking-widest text-xs mb-1">Venue Location</span>
                                <span className="text-lg text-white">Naripura Petrol Pump, Agra</span>
                                <span className="text-xs opacity-60">Uttar Pradesh, India</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-royal-gold font-bold uppercase tracking-widest text-xs mb-1">Residence</span>
                                <span>Mahavir Nagar, Radhey Wali Gali No. 15</span>
                                <span>Jagner Road, Agra</span>
                            </div>
                        </div>

                        <a 
                            href="https://www.google.com/maps/place/Ram+Shri+Garden/@27.1476964,77.9727702,17z/data=!4m6!3m5!1s0x3974768b2accd557:0xc96665afe581de46!8m2!3d27.1476678!4d77.9767721!16s%2Fg%2F1z44vkdjh?hl=en&entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D" 
                            target="_blank" 
                            rel="noreferrer"
                            className="group inline-flex items-center gap-3 mt-10 px-8 py-3 border border-royal-gold text-royal-gold hover:bg-royal-gold hover:text-royal-green transition-all duration-300 font-serif tracking-widest uppercase text-sm"
                        >
                            <span>Navigate to Venue</span>
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Venue;