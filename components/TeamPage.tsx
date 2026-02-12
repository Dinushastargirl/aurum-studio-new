
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { TEAM_MEMBERS, SALON_GALLERY } from '../constants';

const TeamPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-brand-dark">
      {/* Hero */}
      <section className="py-20 text-center container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h4 className="text-brand-gold text-xs uppercase tracking-[0.5em] font-bold mb-4">The Visionaries</h4>
          <h1 className="text-5xl md:text-7xl font-serif text-brand-white mb-6">Meet Our Masters</h1>
          <p className="text-brand-white/60 max-w-2xl mx-auto font-light leading-relaxed">
            Our team consists of internationally trained artists dedicated to the relentless pursuit of perfection in hair and skin care.
          </p>
        </motion.div>
      </section>

      {/* Detailed Profiles */}
      <section className="py-24 space-y-32 container mx-auto px-6">
        {TEAM_MEMBERS.map((member, index) => (
          <motion.div 
            key={member.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16`}
          >
            {/* Image Container */}
            <div className="w-full lg:w-1/2 relative group">
              <div className="absolute -inset-4 border border-brand-gold/10 group-hover:border-brand-gold/30 transition-all duration-500"></div>
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-full h-[600px] object-cover rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Info Container */}
            <div className="w-full lg:w-1/2 space-y-8 text-left">
              <div className="space-y-2">
                <h2 className="text-4xl md:text-5xl font-serif text-brand-white">{member.name}</h2>
                <h3 className="text-brand-gold text-sm uppercase tracking-[0.3em] font-bold">{member.role}</h3>
              </div>
              
              <div className="space-y-6">
                <p className="text-brand-white/80 text-lg leading-relaxed font-light">{member.bio}</p>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div>
                    <h4 className="text-brand-white text-xs uppercase tracking-widest font-bold mb-3">Specialties</h4>
                    <ul className="space-y-1 text-brand-white/50 text-sm font-light">
                      {member.specialties.map(spec => <li key={spec}>• {spec}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-brand-white text-xs uppercase tracking-widest font-bold mb-3">Background</h4>
                    <p className="text-brand-white/50 text-sm font-light">{member.education}</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-6">
                <button className="text-brand-gold border border-brand-gold/30 px-8 py-3 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-brand-gold hover:text-brand-black transition-all">
                  Book with {member.name}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Auto-moving Carousel */}
      <section className="py-24 bg-brand-black/20 overflow-hidden relative">
        <div className="mb-12 text-center">
           <h3 className="text-brand-white font-serif text-3xl">Our Canvas</h3>
           <p className="text-brand-gold text-[10px] uppercase tracking-[0.4em] mt-2">Studio Life & Recent Work</p>
        </div>
        
        <div className="flex w-max animate-scroll gap-4">
           {/* First Set */}
           {SALON_GALLERY.map((img, i) => (
             <div key={`g1-${i}`} className="w-80 h-96 flex-shrink-0 relative group overflow-hidden">
                <img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
             </div>
           ))}
           {/* Duplicated for Seamless Loop */}
           {SALON_GALLERY.map((img, i) => (
             <div key={`g2-${i}`} className="w-80 h-96 flex-shrink-0 relative group overflow-hidden">
                <img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
             </div>
           ))}
        </div>

        <style>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-80px * 5 - 4 * 1rem * 20)); } /* Approximate width of carousel */
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 30s linear infinite;
          }
          .animate-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>
      </section>
    </div>
  );
};

export default TeamPage;
