import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Typewriter = ({ strings }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  useEffect(() => {
    const textToType = strings[currentIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(textToType.substring(0, currentText.length + 1));
        if (currentText === textToType) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(textToType.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % strings.length);
        }
      }
    }, isDeleting ? 50 : 100);
    
    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentIndex, strings]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 border-r-2 border-accent pr-1 animate-pulse">
      {currentText || '\u00A0'}
    </span>
  );
};

const Hero = () => {
  const roles = ["Cloud & Automation", "Frontend Development", "System Administration", "DevOps Engineering"];

  return (
    <section id="home" className="min-h-screen w-full flex items-center justify-center pt-24 pb-12 px-6 md:px-12 relative">
      <div className="container mx-auto max-w-6xl z-10 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-x-20">
        
        {/* Profile Picture (Left side) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-1 flex justify-center w-full md:w-auto"
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full p-1 bg-gradient-to-tr from-accent to-blue-600 shadow-[0_0_40px_rgba(34,211,238,0.3)] group hover:shadow-[0_0_60px_rgba(34,211,238,0.5)] transition-shadow duration-500">
             <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden border-4 border-slate-950 relative">
               {/* Replace this div with an actual <img> tag for the portrait */}
               <div className="absolute inset-0 bg-slate-800 flex items-center justify-center text-slate-500 text-sm">
                 <svg className="w-20 h-20 opacity-50" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
               </div>
               <div className="absolute inset-0 bg-accent/10 mix-blend-overlay"></div>
             </div>
          </div>
        </motion.div>

        {/* Text Area (Right side) */}
        <div className="order-2 w-full md:w-auto flex flex-col items-center md:items-start text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-[5.5rem] font-bold text-white tracking-tight mb-2">
              Saif Ali
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col md:flex-row items-center md:items-start text-lg md:text-2xl text-slate-300 font-medium mb-6 gap-2"
          >
            <span className="hidden md:inline">System Administrator <span className="mx-2 text-slate-500">|</span></span> 
            <span className="md:hidden">System Administrator</span>
            <div className="h-8 md:h-auto font-semibold">
              <Typewriter strings={roles} />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center text-slate-400 mb-8"
          >
            <svg className="w-5 h-5 text-accent mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            Mumbai, India
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <a 
              href="#projects" 
              className="inline-block px-8 py-3 rounded-full border border-accent/50 bg-slate-950/50 hover:bg-accent/10 text-slate-100 hover:text-accent font-medium transition-all shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] backdrop-blur-sm"
            >
              Patch Management
            </a>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
