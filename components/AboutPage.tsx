
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-brand-dark overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://i.ibb.co/0pPpyNCB/about1.jpg")' }}
        >
          <div className="absolute inset-0 bg-brand-black/70 backdrop-blur-sm"></div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-5xl md:text-7xl font-serif text-brand-white mb-4">Our Legacy</h1>
          <div className="w-24 h-[1px] bg-brand-gold mx-auto"></div>
        </motion.div>
      </section>

      {/* Narrative Section */}
      <section className="py-24 container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif text-brand-gold italic">Defining Modern Luxury</h2>
            <p className="text-brand-white/80 text-lg leading-relaxed font-light">
              Founded in 2018, Aurum Studio was born from a simple yet powerful vision: to create a sanctuary where artistry and indulgence meet. Located in the heart of Metropolitan Heights, our studio has become a destination for those who seek not just a service, but a transformation.
            </p>
            <p className="text-brand-white/80 text-lg leading-relaxed font-light">
              The name "Aurum" — the Latin word for gold — reflects our commitment to the "gold standard" of beauty. We believe that true luxury isn't just about premium products or elegant interiors; it's about the precision of a master stylist's hand and the personalized attention that makes every guest feel like royalty.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 py-12">
             <img src="https://i.ibb.co/nqnq3RFT/about2.jpg" alt="Salon Interior" className="rounded-sm shadow-2xl w-full h-80 object-cover" />
             <div className="flex flex-col justify-center space-y-6">
                <h3 className="text-2xl font-serif text-brand-white underline decoration-brand-gold decoration-1 underline-offset-8">Our Philosophy</h3>
                <p className="text-brand-white/60 font-light italic text-base">
                  "We don't just follow trends; we create timeless looks that enhance the natural architecture of your face and the unique texture of your hair."
                </p>
             </div>
          </div>

          <div className="space-y-6">
            <p className="text-brand-white/80 text-lg leading-relaxed font-light">
              Every appointment at Aurum Studio begins with a deep-dive consultation. Our masters listen to your lifestyle needs, hair goals, and aesthetic preferences before suggesting a bespoke plan. We use ethically sourced, professional-grade products that respect both your health and the environment.
            </p>
            <p className="text-brand-white/80 text-lg leading-relaxed font-light">
              Beyond the chair, our studio serves as a creative hub. We regularly host education workshops for our staff to stay ahead of the global beauty curve, ensuring that the techniques we use today are the industry standards of tomorrow.
            </p>
          </div>

          <div className="pt-12 text-center border-t border-brand-white/10">
            <h4 className="text-brand-gold font-serif text-xl mb-4">Welcome to the Gold Standard.</h4>
            <p className="text-brand-white/40 uppercase tracking-[0.3em] text-xs font-bold">AURUM STUDIO TEAM</p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutPage;
