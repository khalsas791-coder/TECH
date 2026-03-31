import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';

const Navbar = ({ setStep, currentStep }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on step change
  useEffect(() => {
    setMobileOpen(false);
  }, [currentStep]);

  const navItems = [
    { name: 'Home', step: 1, id: 'home' },
  ];

  const handleNavClick = (item) => {
    setStep(item.step);
    setMobileOpen(false);
    // Scroll to section if on same step
    setTimeout(() => {
      const el = document.getElementById(item.id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[300] transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'py-3 glass-morphism border-b border-white/5 shadow-xl' 
          : 'py-5 bg-transparent'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => setStep(1)} 
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-primary/30">
              <Zap className="w-5 h-5 text-white fill-current" />
            </div>
            <span className="text-xl font-black tracking-tighter bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              TECH<span className="text-primary italic">FEST</span>
              <span className="text-gray-500 text-sm font-bold ml-1">2026</span>
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            {navItems.map((item) => (
              <button 
                key={item.name} 
                onClick={() => handleNavClick(item)}
                className={`text-xs font-bold tracking-widest uppercase hover:text-primary transition-colors duration-300 relative group ${
                  currentStep === item.step ? 'text-primary' : 'text-gray-400'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-2 left-0 h-[2px] bg-primary transition-all duration-300 ${
                  currentStep === item.step ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </button>
            ))}
            <button 
              onClick={() => setStep(3)}
              className="px-5 py-2.5 rounded-full border border-primary bg-primary/10 text-white text-xs font-bold tracking-widest uppercase hover:bg-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
            >
              Join Now ⚡
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[60px] left-0 w-full z-[299] glass-morphism border-b border-white/5 shadow-2xl"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl font-bold text-sm uppercase tracking-widest transition-all duration-200 ${
                    currentStep === item.step 
                      ? 'bg-primary/20 text-primary border border-primary/30' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <button 
                onClick={() => { setStep(3); setMobileOpen(false); }}
                className="mt-3 w-full py-4 bg-primary text-white font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-primary/90 transition-colors"
              >
                Join Now ⚡
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop for mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[298] bg-black/50 md:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
