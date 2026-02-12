
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CTASection: React.FC = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Visual background element */}
      <div className="absolute inset-0 z-0 bg-brand-primary">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-black/20 skew-x-12 translate-x-20"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center text-brand-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h2 className="text-4xl md:text-6xl font-serif leading-tight">
            Ready for your <span className="text-brand-gold italic">transformation?</span>
          </h2>
          <p className="text-lg md:text-xl font-light text-brand-white/80 max-w-2xl mx-auto tracking-wide">
            Book your personalized session today and experience the artistry of AURUM STUDIO.
          </p>
          <div className="pt-4">
            <Link to="/book">
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: '#D4AF37', color: '#121212' }}
                whileTap={{ scale: 0.98 }}
                className="bg-brand-black text-brand-white px-12 py-5 text-sm uppercase tracking-[0.3em] font-bold rounded-sm transition-all shadow-2xl"
              >
                Reserve Your Spot
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
