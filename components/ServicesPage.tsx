
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { SERVICES_DETAILED } from '../constants';

const ServicesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-brand-dark">
      {/* Header */}
      <section className="py-20 bg-brand-black/20 text-center container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="text-brand-gold text-xs uppercase tracking-[0.5em] font-bold mb-4">Curated Experiences</h4>
          <h1 className="text-5xl md:text-7xl font-serif text-brand-white mb-6">Service Menu</h1>
          <p className="text-brand-white/60 max-w-2xl mx-auto font-light leading-relaxed">
            All services are tailored to the individual. Prices may vary based on hair length, texture, and technical complexity.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {SERVICES_DETAILED.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-brand-black/30 p-8 md:p-12 border border-brand-white/5 rounded-sm relative"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-8 bg-brand-gold"></div>
                <h2 className="text-3xl font-serif text-brand-gold italic">{cat.category}</h2>
              </div>
              
              <p className="text-brand-white/50 text-sm italic mb-10 font-light leading-relaxed">
                {cat.description}
              </p>

              <div className="space-y-8">
                {cat.items.map((item) => (
                  <div key={item.name} className="group cursor-default">
                    <div className="flex justify-between items-baseline gap-4 mb-2">
                      <h3 className="text-brand-white text-lg font-medium group-hover:text-brand-gold transition-colors">{item.name}</h3>
                      <div className="flex-grow border-b border-brand-white/10 border-dotted h-px mb-1"></div>
                      <span className="text-brand-gold font-serif italic text-lg">{item.price}</span>
                    </div>
                    <p className="text-brand-white/40 text-xs font-light max-w-sm">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Consult Section */}
      <section className="py-24 container mx-auto px-6 text-center border-t border-brand-white/5">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto space-y-8"
        >
          <h3 className="text-3xl font-serif text-brand-white">Not sure which service is right for you?</h3>
          <p className="text-brand-white/60 font-light">
            We offer complimentary 15-minute consultations to discuss your goals and provide a custom quote.
          </p>
          <div className="pt-4">
            <button className="bg-brand-primary text-brand-white px-10 py-4 text-xs uppercase tracking-widest font-bold hover:bg-brand-primary/80 transition-all rounded-sm">
              Schedule Consultation
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default ServicesPage;
