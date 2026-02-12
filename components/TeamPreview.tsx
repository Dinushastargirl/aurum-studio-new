
import React from 'react';
import { motion } from 'framer-motion';
import { TEAM_MEMBERS } from '../constants';
import { Link } from 'react-router-dom';

const TeamPreview: React.FC = () => {
  return (
    <section id="team" className="py-24 bg-brand-black/30">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 space-y-4"
        >
          <h4 className="text-brand-gold text-xs uppercase tracking-[0.5em] font-medium">Meet the Artists</h4>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-white tracking-wide">Our Master Stylists</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-brand-dark rounded-sm mb-6">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
                <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 text-left">
                  <p className="text-brand-white/80 text-sm font-light italic leading-relaxed">
                    {/* Fixed: Changing member.description to member.bio as per constant definitions */}
                    {member.bio}
                  </p>
                </div>
              </div>
              <h3 className="text-2xl font-serif text-brand-white mb-1 group-hover:text-brand-gold transition-colors">{member.name}</h3>
              <p className="text-brand-gold text-xs uppercase tracking-widest font-medium opacity-80">{member.role}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Link to="/team" className="bg-brand-white/5 hover:bg-brand-white/10 text-brand-white border border-brand-white/10 px-12 py-4 text-xs uppercase tracking-widest transition-all">
            More Details
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamPreview;
