
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';

interface Splatter {
  id: number;
  x: number;
  y: number;
}

const CursorEffect: React.FC = () => {
  const [splatters, setSplatters] = useState<Splatter[]>([]);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 250 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.matchMedia('(pointer: fine)').matches);
    };
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a, button, input, textarea, [role="button"]');
      setIsHovering(!!isInteractive);
    };

    const handleClick = (e: MouseEvent) => {
      if (!window.matchMedia('(pointer: fine)').matches) return;
      
      const newSplatter: Splatter = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };

      setSplatters((prev) => [...prev, newSplatter]);

      // Cleanup splatter after animation finishes
      setTimeout(() => {
        setSplatters((prev) => prev.filter((s) => s.id !== newSplatter.id));
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleClick);

    return () => {
      window.removeEventListener('resize', checkIsDesktop);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleClick);
    };
  }, [mouseX, mouseY]);

  if (!isDesktop) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Click Splatters */}
      <AnimatePresence>
        {splatters.map((splatter) => (
          <motion.div
            key={splatter.id}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 2.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              position: 'absolute',
              left: splatter.x,
              top: splatter.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="relative">
              {/* Gold Splatter Blob */}
              <div className="w-12 h-12 bg-brand-gold rounded-full opacity-40 blur-sm"></div>
              {/* Smaller details */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0 }}
                  animate={{ 
                    x: (Math.random() - 0.5) * 60, 
                    y: (Math.random() - 0.5) * 60,
                    scale: Math.random() * 0.5 
                  }}
                  className="absolute inset-0 w-2 h-2 bg-brand-gold rounded-full"
                  style={{ left: '50%', top: '50%' }}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Custom Brush Cursor */}
      <motion.div
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
          translateX: '-20%',
          translateY: '-80%',
        }}
        animate={{
          scale: isHovering ? 1.2 : 1,
          rotate: isHovering ? 15 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div className="relative">
          {/* Subtle Glow */}
          <div className={`absolute -inset-4 bg-brand-gold/10 blur-xl rounded-full transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`}></div>
          
          {/* The Brush (SVG) */}
          <svg 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none" 
            className="text-brand-gold drop-shadow-lg"
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" />
            <path d="M7.07 14.94c-3.91 3.91-4.63 9.06-4.63 9.06s5.15-.73 9.06-4.63" />
            <path d="m11.12 19.88 3.39-3.39" />
            <path d="m4.12 12.88 3.39-3.39" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
};

export default CursorEffect;
