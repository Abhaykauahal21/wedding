import React from 'react';
import SectionWrapper from './ui/SectionWrapper';
import { OrnamentalDivider } from './ui/Decorations';

const FamilyInvite: React.FC = () => {
  return (
    <SectionWrapper id="family" className="bg-royal-cream-dark text-center py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white p-2 shadow-2xl border border-royal-gold/30">
            <div className="border-2 border-dashed border-royal-gold p-8 md:p-16 relative overflow-hidden">
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-royal-maroon"></div>
                <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-royal-maroon"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-royal-maroon"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-royal-maroon"></div>

                <p className="font-hindi text-2xl md:text-3xl text-royal-maroon leading-relaxed font-bold mb-4">
                    !! Om Shri Ganeshay Namah !!
                </p>
                
                <p className="font-hindi text-xl text-gray-600 mb-8 italic leading-relaxed">
                    “विघ्न हरन मंगल करण, श्री गणपति महाराज।<br/>
                    प्रथम निमंत्रण आपको, पूर्ण करियो काज।।”
                </p>

                <OrnamentalDivider />

                <div className="font-serif text-lg md:text-xl text-gray-800 space-y-6">
                    <p className="text-xl">
                        With joy in our hearts and the blessings of our ancestors,<br/>
                        <b>Mrs. Maya Devi & Mr. Satyabhan Singh Tomar</b>
                    </p>
                    <p className="italic text-royal-green">request the honour of your presence at the Marriage Ceremony of their beloved grandson</p>
                    
                    <div className="grid md:grid-cols-3 items-start gap-8 my-12">
                        {/* Sumit Section */}
                        <div className="text-center md:text-right">
                             <h3 className="font-script text-5xl text-royal-maroon">Sumit Tomar</h3>
                             <p className="text-sm text-gray-600 mt-2 font-semibold">(S/o Mrs. Geeta Devi & Mr. Sanjay Tomar)</p>
                             <p className="text-xs text-gray-500 mt-2 leading-relaxed md:w-3/4 md:ml-auto">
                                R/o Mahavir Nagar, Radhey Wali Gali No. 15,<br/>
                                Jagner Road, Agra
                             </p>
                        </div>

                        <div className="text-3xl text-royal-gold font-script self-center">&</div>

                        {/* Tanushka Section */}
                        <div className="text-center md:text-left">
                             <h3 className="font-script text-5xl text-royal-maroon">Tanushka</h3>
                             <p className="text-sm text-gray-600 mt-2 font-semibold">(D/o Mr. Netrapal Singh Sikarwar)</p>
                             <p className="text-xs text-gray-500 mt-2 leading-relaxed md:w-3/4 md:mr-auto">
                                R/o Village-Mehdewa, Iradatnagar,<br/>
                                Agra
                             </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default FamilyInvite;