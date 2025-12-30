import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);
      // Show back to top button after scrolling down 300px
      setShowBackToTop(scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* --- DESKTOP NAVIGATION (FIXED) --- */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:flex fixed top-0 left-0 right-0 z-50 justify-center pt-6 pointer-events-none"
      >
        <div 
            className={`pointer-events-auto transition-all duration-500 ease-out flex items-center justify-between px-6 
            ${scrolled 
                ? 'w-[60%] py-3 bg-white/70 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.05)] rounded-full' 
                : 'w-full max-w-[1400px] py-6 bg-transparent'
            }`}
        >
          {/* Logo (Desktop) */}
          <a href="#" className="font-display font-bold text-xl tracking-tighter relative z-10 group">
            NOVA<span className="text-nova-blue group-hover:text-nova-black transition-colors">.</span>
          </a>

          {/* Links (Desktop) */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-gray-100/50 rounded-full px-2 py-1 mr-4 border border-white/50 backdrop-blur-sm">
                {NAV_LINKS.map((link, index) => (
                <a
                    key={link.label}
                    href={link.href}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="relative px-5 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-nova-black"
                >
                    {hoveredIndex === index && (
                        <motion.span
                            layoutId="nav-hover"
                            className="absolute inset-0 bg-white rounded-full shadow-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                    )}
                    <span className="relative z-10">{link.label}</span>
                </a>
                ))}
            </div>

            <a 
              href="#contato"
              className="relative overflow-hidden px-6 py-2.5 bg-nova-black text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-neutral-800 transition-all duration-300 group"
            >
              <span className="relative z-10 group-hover:text-nova-blue transition-colors duration-300">Vamos Conversar</span>
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </motion.nav>

      {/* --- MOBILE LAYOUT --- */}
      {/* Note: The main Logo is now inside Hero.tsx for mobile flow */}

      {/* Mobile Back to Top Button (Bottom Right) */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="lg:hidden fixed bottom-6 right-6 z-50 w-12 h-12 bg-nova-black text-white rounded-full shadow-xl hover:bg-neutral-800 flex items-center justify-center border border-white/10"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;