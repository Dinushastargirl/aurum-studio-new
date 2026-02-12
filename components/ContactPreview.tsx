
import React from 'react';
import { motion } from 'framer-motion';
import { CONTACT_INFO } from '../constants';

const ContactPreview: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold">Visit Us</h4>
            <p className="text-brand-white/80 font-light text-lg">{CONTACT_INFO.address}</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold">Connect</h4>
            <p className="text-brand-white/80 font-light text-lg">
              {CONTACT_INFO.phone}<br/>
              {CONTACT_INFO.email}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold">Hours</h4>
            <p className="text-brand-white/80 font-light text-lg">
              Mon - Sat: 9am - 8pm<br/>
              Sun: 10am - 5pm
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactPreview;
