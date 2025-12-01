import React from 'react';
import SectionWrapper from './ui/SectionWrapper';
import { TimelineEvent } from '../types';
import { Music, Tent, Utensils, Flame, Car, HeartHandshake, Baby } from 'lucide-react';
import { OrnamentalDivider } from './ui/Decorations';

const events: TimelineEvent[] = [
  {
    id: 1,
    title: "Lagan & Tika",
    date: "Sunday, 7th Dec 2025",
    time: "4:00 PM",
    description: "Beginning the auspicious rituals.",
    location: "Ram Shree Garden, Agra",
    iconType: "fire"
  },
  {
    id: 2,
    title: "Dinner",
    date: "Sunday, 7th Dec 2025",
    time: "7:00 PM",
    description: "Join us for a celebratory dinner.",
    location: "Ram Shree Garden, Naripura Petrol Pump, Agra",
    iconType: "dinner"
  },
  {
    id: 3,
    title: "Departure of Barat",
    date: "Thursday, 11th Dec 2025",
    time: "4:00 PM",
    description: "Barat will depart from our Residence to Mehdewa, Iradatnagar.",
    location: "Mahavir Nagar, Agra",
    iconType: "car"
  },
  {
    id: 4,
    title: "Vadhu Aagman",
    date: "Friday, 12th Dec 2025",
    time: "Early Morning",
    description: "Welcoming the bride to her new home.",
    location: "Residence, Agra",
    iconType: "hand"
  },
  {
    id: 5,
    title: "Ladies Sangeet",
    date: "Saturday, 13th Dec 2025",
    time: "2:00 PM",
    description: "A joyous celebration with music and dance.",
    location: "Residence, Agra",
    iconType: "music"
  }
];

const getIcon = (type: string) => {
  const className = "w-5 h-5 text-white";
  switch (type) {
    case 'music': return <Music className={className} />;
    case 'ring': return <Tent className={className} />;
    case 'fire': return <Flame className={className} />;
    case 'dinner': return <Utensils className={className} />;
    case 'car': return <Car className={className} />;
    case 'hand': return <HeartHandshake className={className} />;
    default: return <Tent className={className} />;
  }
};

const Timeline: React.FC = () => {
  return (
    <SectionWrapper id="events" className="bg-royal-cream text-gray-800">
      <div className="text-center mb-16">
        <p className="font-hindi text-xl text-royal-maroon mb-2">|| मंगल्म् भगवान विष्णु, मंगल्म् गरुड़ ध्वज ||</p>
        <h2 className="font-script text-6xl text-royal-maroon drop-shadow-sm">Golden Moments</h2>
        <OrnamentalDivider />
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Center Line with gradient */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-royal-gold to-transparent md:ml-0"></div>

        <div className="flex flex-col gap-12">
          {events.map((event, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={event.id} className={`relative flex flex-col md:flex-row items-center md:items-start w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Content Card */}
                <div className="w-full md:w-[calc(50%-3rem)] pl-12 md:pl-0">
                  <div className={`
                    bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)] 
                    border border-royal-gold/20 relative overflow-hidden group transition-all duration-300 hover:shadow-xl hover:border-royal-gold/50
                    ${isEven ? 'md:text-left rounded-tr-3xl rounded-bl-3xl' : 'md:text-right rounded-tl-3xl rounded-br-3xl'}
                  `}>
                    {/* Decorative Corner inside card */}
                    <div className="absolute top-0 w-20 h-20 bg-royal-gold/5 rounded-full blur-2xl -z-0"></div>
                    
                    <h3 className="font-title text-4xl text-royal-maroon mb-2 relative z-10">{event.title}</h3>
                    
                    <div className={`flex flex-col gap-1 mb-4 relative z-10 ${isEven ? 'md:items-start' : 'md:items-end'}`}>
                        <span className="font-serif font-bold text-royal-green text-lg border-b border-royal-gold/30 pb-1 inline-block">
                            {event.date}
                        </span>
                        <span className="font-serif text-gray-500 text-sm tracking-widest uppercase">{event.time}</span>
                    </div>
                    
                    <p className="font-serif text-gray-700 italic mb-4 relative z-10">{event.description}</p>
                    
                    <div className={`flex items-center gap-2 text-royal-gold-dark font-semibold text-sm relative z-10 ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                        <span className="uppercase tracking-wide text-xs">Venue:</span>
                        {event.location}
                    </div>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 z-20">
                  <div className="w-10 h-10 bg-royal-green rounded-full flex items-center justify-center border-4 border-royal-cream shadow-lg">
                    {getIcon(event.iconType)}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Kids Invitation */}
        <div className="mt-16 text-center">
             <div className="inline-block px-8 py-4 border-2 border-royal-gold/30 rounded-full bg-white shadow-md">
                 <div className="flex items-center justify-center gap-2 text-royal-maroon mb-1">
                     <Baby size={20} />
                     <span className="font-serif font-bold tracking-wide uppercase">Kids Invitation</span>
                 </div>
                 <p className="font-script text-2xl text-royal-green">Shivansh & Rudra Pratap</p>
             </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Timeline;