
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES_PREVIEW } from '../constants';
import { Link } from 'react-router-dom';

const ServicesPreview: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-brand-gold text-xs uppercase tracking-[0.5em] font-medium">Exquisite Care</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-white">Curated Services</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
             <Link to="/services" className="text-brand-white/60 hover:text-brand-gold transition-colors text-xs uppercase tracking-widest flex items-center gap-2 group">
               Full Menu <span className="group-hover:translate-x-2 transition-transform">→</span>
             </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES_PREVIEW.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-brand-black/20 border border-brand-white/5 hover:border-brand-gold/30 transition-all duration-500 rounded-sm flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-brand-primary/10 flex items-center justify-center text-3xl mb-6 group-hover:bg-brand-primary/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif text-brand-white mb-3 group-hover:text-brand-gold transition-colors">{service.title}</h3>
              <p className="text-brand-white/60 text-sm font-light mb-8 flex-grow leading-relaxed">
                {service.description}
              </p>
              <Link to="/services" className="text-[10px] uppercase tracking-[0.2em] text-brand-white/40 group-hover:text-brand-white border-b border-transparent group-hover:border-brand-gold transition-all pb-1">
                Learn More
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
