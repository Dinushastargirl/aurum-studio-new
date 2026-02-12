
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://i.ibb.co/SwZsqDFb/hero.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-brand-dark/60 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-8xl font-serif text-brand-white mb-6 tracking-tight leading-tight">
            Elevate Your <span className="text-brand-gold italic">Essence</span>
          </h1>
          <p className="text-lg md:text-xl font-light text-brand-white/80 max-w-2xl mx-auto mb-10 tracking-[0.1em] uppercase">
            Luxury hair and beauty artistry in the heart of the city.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-primary text-brand-white px-10 py-4 text-sm uppercase tracking-widest font-semibold rounded-sm transition-shadow hover:shadow-2xl hover:shadow-brand-primary/40"
            >
              Book Appointment
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ background: "rgba(255,255,255,0.1)" }}
              className="border border-brand-white/30 text-brand-white px-10 py-4 text-sm uppercase tracking-widest font-semibold rounded-sm transition-colors"
            >
              View Services
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-white/40">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
