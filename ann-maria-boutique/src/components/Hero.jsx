import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      
      {/* Background Image with Parallax effect feeling */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=2883&auto=format&fit=crop" 
          alt="Ann Maria Boutique Bridal" 
          className="w-full h-full object-cover opacity-90"
        />
        {/* Dark Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        
        {/* Animated Subtitle */}
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white text-xs md:text-sm tracking-[0.3em] uppercase mb-4 border-b border-brand-gold pb-2"
        >
          Kozhencherry's Finest
        </motion.span>

        {/* Animated Main Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-8xl font-serif text-white mb-6 leading-tight"
        >
          Ann Maria <br/> 
          <span className="italic font-light text-brand-gold">Boutique</span>
        </motion.h1>

        {/* Animated CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button className="bg-white/10 backdrop-blur-md border border-white text-white px-10 py-4 text-sm tracking-widest uppercase hover:bg-brand-primary hover:border-brand-primary hover:scale-105 transition-all duration-300 shadow-2xl">
            Book Appointment
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;