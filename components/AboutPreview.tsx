
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AboutPreview: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 flex justify-center"
          >
            <Link to="/about" className="group relative block transition-transform duration-500 hover:scale-105">
              <div className="absolute -inset-4 border border-brand-gold/20 rounded-full group-hover:border-brand-gold/40 transition-colors duration-500 animate-pulse"></div>
              <img 
                src="https://i.ibb.co/7Tz8WwT/logo.png" 
                alt="Aurum Studio Logo" 
                className="w-48 h-48 md:w-64 md:h-64 object-contain filter drop-shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-8"
          >
            <div className="space-y-4">
              <h4 className="text-brand-gold text-sm uppercase tracking-[0.4em] font-medium">Our Story</h4>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-white leading-tight">
                Where Beauty Meets <br/><span className="italic">Pure Gold.</span>
              </h2>
            </div>
            
            <p className="text-brand-white/70 text-lg font-light leading-relaxed">
              At Aurum Studio, we believe that everyone deserves to shine. Our salon is a sanctuary of style, offering top-tier services in a warm and inviting atmosphere. We use only the finest products to ensure you look and feel your absolute best.
            </p>
            
            <Link to="/about" className="inline-flex items-center gap-3 text-brand-white hover:text-brand-gold transition-colors duration-300 uppercase text-xs tracking-[0.3em] font-bold group">
              Learn More About Us
              <span className="w-8 h-[1px] bg-brand-white group-hover:bg-brand-gold group-hover:w-12 transition-all duration-300"></span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
