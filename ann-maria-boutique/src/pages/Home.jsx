import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Collections from '../components/Collections'; // Fixed Layout
import NewArrivals from '../components/NewArrivals'; // Stunning 5-Column Grid
import Testimonials from '../components/Testimonials'; // Trust Section

const Home = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* 1. Main Hero Banner */}
      <Hero />
      
      {/* 2. Cultured Collections (Categories) */}
      <Collections />
      
      {/* 3. The New Stunning Collection (5-Column Grid) */}
      <NewArrivals />
      
      {/* 4. Real Brides Testimonials */}
      <Testimonials />
      
      {/* 5. Brand Story Section */}
      <section className="py-24 px-6 bg-brand-cream text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-serif italic mb-8 text-gray-500 font-light">
            "Fashion is the armor to survive the reality of everyday life."
          </h3>
          <p className="text-brand-dark text-lg md:text-xl leading-relaxed font-light">
            At <span className="font-bold text-brand-primary">Ann Maria</span>, we don't just sell clothes; 
            we craft personalities. From the intricate lace of our Christian wedding gowns to the 
            vibrant hues of our party wear, every piece is selected to tell a story.
          </p>
          
          {/* Decorative Separator */}
          <div className="w-24 h-1 bg-brand-primary mx-auto mt-12 opacity-20"></div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;