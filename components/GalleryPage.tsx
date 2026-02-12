
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY_IMAGES } from '../constants';

const GalleryPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % GALLERY_IMAGES.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <div className="pt-24 min-h-screen bg-brand-dark pb-24">
      {/* Header */}
      <section className="py-20 text-center container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="text-brand-gold text-xs uppercase tracking-[0.5em] font-bold mb-4">The Portfolio</h4>
          <h1 className="text-5xl md:text-7xl font-serif text-brand-white mb-6">Artistry Captured</h1>
          <p className="text-brand-white/60 max-w-2xl mx-auto font-light leading-relaxed">
            A visual journey through our finest transformations and studio moments. Every image tells a story of refined elegance.
          </p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedImage(index)}
              className={`group relative overflow-hidden cursor-pointer rounded-sm border border-brand-white/5 
                ${index % 4 === 0 ? 'lg:row-span-2' : ''} 
                ${index % 7 === 0 ? 'lg:col-span-2' : ''}`}
            >
              {/* Image */}
              <motion.img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-brand-gold text-[10px] uppercase tracking-widest font-bold mb-2">{image.category}</p>
                  <h3 className="text-brand-white text-xl font-serif">{image.title}</h3>
                </div>
              </div>

              {/* Gold Border Flash on Hover */}
              <div className="absolute inset-0 border-0 group-hover:border-[1px] border-brand-gold/30 transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button 
              className="absolute top-8 right-8 text-brand-white hover:text-brand-gold transition-colors z-50 p-2"
              onClick={() => setSelectedImage(null)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Navigation Buttons */}
            <button 
              className="absolute left-4 md:left-8 text-brand-white/50 hover:text-brand-gold transition-colors z-50 p-4"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-16 md:w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              className="absolute right-4 md:right-8 text-brand-white/50 hover:text-brand-gold transition-colors z-50 p-4"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-16 md:w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Main Image */}
            <motion.div 
              key={selectedImage}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={GALLERY_IMAGES[selectedImage].url} 
                alt={GALLERY_IMAGES[selectedImage].title}
                className="max-h-[80vh] w-auto object-contain rounded-sm shadow-2xl"
              />
              <div className="mt-8 text-center space-y-2">
                <h3 className="text-brand-white text-2xl md:text-3xl font-serif italic tracking-wide">
                  {GALLERY_IMAGES[selectedImage].title}
                </h3>
                <p className="text-brand-gold text-xs uppercase tracking-[0.5em]">
                  {GALLERY_IMAGES[selectedImage].category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryPage;
