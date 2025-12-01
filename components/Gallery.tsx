import React, { useState } from 'react';
import SectionWrapper from './ui/SectionWrapper';
import { GalleryImage } from '../types';
import { OrnamentalDivider } from './ui/Decorations';
import { motion, AnimatePresence } from 'framer-motion';

const images: GalleryImage[] = [
  { id: 1, src: "https://picsum.photos/800/600?random=1", alt: "Couple Shot 1", size: 'small' },
  { id: 2, src: "https://picsum.photos/800/1200?random=2", alt: "Couple Shot 2", size: 'tall' },
  { id: 3, src: "https://picsum.photos/800/800?random=3", alt: "Couple Shot 3", size: 'small' },
  { id: 4, src: "https://picsum.photos/800/600?random=4", alt: "Couple Shot 4", size: 'large' },
  { id: 5, src: "https://picsum.photos/800/800?random=5", alt: "Couple Shot 5", size: 'small' },
  { id: 6, src: "https://picsum.photos/800/1200?random=6", alt: "Couple Shot 6", size: 'tall' },
];

const Gallery: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <SectionWrapper id="gallery" className="bg-white">
      <div className="text-center mb-12">
        <h2 className="font-script text-5xl md:text-6xl text-royal-maroon">Captured Moments</h2>
        <OrnamentalDivider />
        <p className="font-serif text-gray-600">A glimpse into our beautiful journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
        {images.map((image, index) => (
          <motion.div
            key={image.id}
            layoutId={`image-${image.id}`}
            onClick={() => setSelectedId(image.id)}
            className={`relative cursor-pointer overflow-hidden rounded-lg shadow-md group ${
              image.size === 'tall' ? 'md:row-span-2' : image.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''
            }`}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img 
              src={image.src} 
              alt={image.alt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white font-serif text-lg tracking-widest">VIEW</span>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedId(null)}
          >
            <motion.div 
              layoutId={`image-${selectedId}`} 
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()} // Prevent close on image click
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute -top-12 right-0 text-white text-4xl hover:text-royal-gold"
              >
                &times;
              </button>
              <img 
                src={images.find(i => i.id === selectedId)?.src} 
                alt="Selected" 
                className="w-full h-full object-contain rounded-sm border-4 border-royal-gold" 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
};

export default Gallery;