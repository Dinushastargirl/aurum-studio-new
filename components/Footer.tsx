
import React from 'react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black py-16 border-t border-brand-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-brand-gold tracking-widest">AURUM STUDIO</h3>
            <p className="text-brand-white/60 font-light leading-relaxed max-w-xs">
              Exceptional artistry in hair and beauty, tailored for the discerning individual. Experience the gold standard of pampering.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.3em] font-semibold text-brand-white">Find Us</h4>
            <div className="space-y-4 text-brand-white/70 font-light text-sm">
              <p>{CONTACT_INFO.address}</p>
              <p>Email: {CONTACT_INFO.email}</p>
              <p>Call: {CONTACT_INFO.phone}</p>
            </div>
          </div>

          {/* Newsletter / Booking */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.3em] font-semibold text-brand-white">Stay Inspired</h4>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-transparent border-b border-brand-white/20 py-2 w-full focus:outline-none focus:border-brand-gold transition-colors text-sm"
              />
              <button className="text-brand-gold uppercase tracking-widest text-[10px] ml-4 font-bold border-b border-brand-gold">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-brand-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-brand-white/30">
          <p>© {new Date().getFullYear()} AURUM STUDIO. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
