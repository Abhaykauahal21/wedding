import React from 'react';
import SectionWrapper from './ui/SectionWrapper';
import { OrnamentalDivider } from './ui/Decorations';
import { Phone } from 'lucide-react';

const RSVP: React.FC = () => {
  return (
    <SectionWrapper id="compliments" className="bg-royal-cream pb-24">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Main Card Container */}
        <div className="bg-[#fffef8] shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative border-t-4 border-royal-green p-8 md:p-16">
            
            <div className="text-center mb-12">
                <h2 className="font-script text-5xl text-royal-maroon">With Best Compliments</h2>
                <OrnamentalDivider />
            </div>

            <div className="grid md:grid-cols-3 gap-12 text-center font-serif">
                
                {/* Special Request */}
                <div className="flex flex-col gap-4 relative">
                    <div className="absolute inset-0 border border-royal-gold/20 pointer-events-none m-[-10px]"></div>
                    <h4 className="text-royal-maroon font-bold uppercase tracking-widest text-sm border-b border-royal-gold/30 pb-2 inline-block mx-auto w-2/3">
                        Special Request
                    </h4>
                    <div className="text-gray-700 space-y-2">
                        <p>Renu Bhadauria – Mahendra Singh Bhadauria <span className="text-xs text-royal-green font-bold">(Army)</span></p>
                        <p>Reena Tomar – Ajay Singh Tomar</p>
                        <p className="italic">Priyal, Shrishty, Sandhya</p>
                    </div>
                </div>

                {/* W.B.C From */}
                <div className="flex flex-col gap-4 relative">
                     <div className="absolute inset-0 border border-royal-gold/20 pointer-events-none m-[-10px]"></div>
                    <h4 className="text-royal-maroon font-bold uppercase tracking-widest text-sm border-b border-royal-gold/30 pb-2 inline-block mx-auto w-2/3">
                        With Best Compliments
                    </h4>
                    <div className="text-gray-700 space-y-2">
                        <p>Dharmendra Singh</p>
                        <p>Vinod, Raju, Ajay Tomar</p>
                        <p>Vijay <span className="text-xs">(Govt. Teacher)</span>, Shiva</p>
                        <p className="font-bold text-royal-maroon mt-2">& Entire Tomar Family</p>
                    </div>
                </div>

                {/* RSVP List (Names only) */}
                <div className="flex flex-col gap-4 relative">
                     <div className="absolute inset-0 border border-royal-gold/20 pointer-events-none m-[-10px]"></div>
                     <h4 className="text-royal-maroon font-bold uppercase tracking-widest text-sm border-b border-royal-gold/30 pb-2 inline-block mx-auto w-2/3">
                        R.S.V.P.
                     </h4>
                     <p className="text-gray-700 leading-loose text-sm">
                         Sandeep, Sunil, Amit, Prince, Ayush, Karan, Dev, Raj, Ankur, Naveen, Sarthak, Saksham, Shrishty
                     </p>
                </div>
            </div>

            {/* Contact Numbers */}
            <div className="mt-16 flex flex-col items-center gap-4">
                <div className="h-[1px] w-32 bg-royal-gold/40 mb-4"></div>
                <p className="font-serif text-gray-500 italic mb-2">For any queries, please contact:</p>
                <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-royal-maroon font-serif text-lg">
                     <a href="tel:9456093237" className="flex items-center gap-2 hover:text-royal-gold transition-colors">
                        <Phone size={18} />
                        <span>9456093237</span>
                     </a>
                     <a href="tel:9149350754" className="flex items-center gap-2 hover:text-royal-gold transition-colors">
                        <Phone size={18} />
                        <span>9149350754</span>
                     </a>
                     <a href="tel:989705589" className="flex items-center gap-2 hover:text-royal-gold transition-colors">
                        <Phone size={18} />
                        <span>989705589</span>
                     </a>
                </div>
            </div>

        </div>
      </div>
    </SectionWrapper>
  );
};

export default RSVP;