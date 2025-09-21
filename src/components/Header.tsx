import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`w-full py-6 fixed top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-blue-950/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'
    }`}>
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto px-4 flex justify-between items-center"
      >
        
      </motion.div>
    </header>
  );
}