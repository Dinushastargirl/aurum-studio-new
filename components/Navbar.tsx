
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple scroll spy logic
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -200 && rect.top <= 400) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-brand-dark/80 backdrop-blur-md border-brand-white/10 py-4' 
          : 'bg-transparent border-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center space-x-2 group">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-brand-gold/30 flex items-center justify-center bg-brand-black">
             <span className="text-brand-gold font-serif text-2xl font-bold">A</span>
             <motion.div 
               className="absolute inset-0 bg-brand-gold/10"
               initial={{ opacity: 0 }}
               whileHover={{ opacity: 1 }}
             />
          </div>
          <span className="text-xl font-serif tracking-widest text-brand-white group-hover:text-brand-gold transition-colors duration-300">
            AURUM STUDIO
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-xs uppercase tracking-[0.2em] font-medium text-brand-white/70 hover:text-brand-white transition-colors py-2"
              onClick={() => setActiveSection(link.href.substring(1))}
            >
              {link.label}
              {activeSection === link.href.substring(1) && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-[1px] bg-brand-gold"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
          <button className="bg-brand-primary hover:bg-brand-primary/90 text-white px-6 py-2 text-xs uppercase tracking-widest transition-all duration-300 rounded-sm shadow-lg shadow-brand-primary/20">
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-brand-white p-2"
          onClick={toggleMobileMenu}
        >
          <div className="w-6 h-5 relative flex flex-col justify-between">
            <span className={`w-full h-[1px] bg-current transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-full h-[1px] bg-current transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-full h-[1px] bg-current transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-brand-dark z-50 flex flex-col items-center justify-center space-y-8 lg:hidden"
          >
            <button 
              className="absolute top-8 right-8 text-brand-white text-3xl"
              onClick={toggleMobileMenu}
            >
              &times;
            </button>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-2xl font-serif text-brand-white hover:text-brand-gold transition-colors"
                onClick={toggleMobileMenu}
              >
                {link.label}
              </a>
            ))}
            <button className="bg-brand-gold text-brand-dark font-bold px-10 py-4 uppercase tracking-widest rounded-sm mt-4">
              Book Your Visit
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
