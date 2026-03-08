import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const Collections = () => {
  return (
    <section className="py-24 px-4 md:px-8 bg-brand-cream">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-primary text-xs uppercase tracking-[0.3em] font-bold block mb-3"
          >
            Curated Excellence
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-brand-dark"
          >
            The Collection
          </motion.h2>
        </div>

        {/* The Perfect 3-Column Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 md:h-[800px] auto-rows-[300px] md:auto-rows-auto">
          
          {/* 1. TALL LEFT ITEM */}
          <CollectionCard 
            title="Signature Gowns" 
            subtitle="Fairytale Elegance"
            img="https://www.teutamatoshi.com/cdn/shop/files/WhatsAppImage2023-05-29at11.11.15.jpg?v=1685351564"
            className="md:col-span-1 md:row-span-2 h-full"
            delay={0.1}
          />

          {/* 2. MIDDLE COLUMN (STACKED) */}
          <div className="md:col-span-1 md:row-span-2 flex flex-col gap-4 md:gap-6 h-full">
            {/* Top Middle */}
            <CollectionCard 
              title="Party Wear" 
              subtitle="Vibrant & Chic"
              img="https://www.villoni.com/cdn/shop/files/Villoni-Boutique-W5377-PINK-7794.webp?v=1764094961&width=1500"
              className="flex-1"
              delay={0.2}
            />
            {/* Bottom Middle */}
            <CollectionCard 
              title="Christian Bridal" 
              subtitle="Modern Grace"
              img="https://studioelitechicago.com/cdn/shop/articles/NB-3678-Silver-Long-Formal-Dress-Stitched-Nakoosh-Shop-2751.jpg?v=1744456308"
              className="flex-1"
              delay={0.3}
            />
          </div>

          {/* 3. TALL RIGHT ITEM */}
          <CollectionCard 
            title="Custom Stitching" 
            subtitle="Made to Measure"
            img="https://5.imimg.com/data5/QE/CC/EH/SELLER-10038744/long-designer-dress.jpg"
            className="md:col-span-1 md:row-span-2 h-full"
            delay={0.4}
          />

        </div>
      </div>
    </section>
  );
};

// Reusable Card Component for cleaner code
const CollectionCard = ({ title, subtitle, img, className, delay }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: delay }}
    className={`relative group overflow-hidden rounded-sm cursor-pointer ${className}`}
  >
    <Link to="/shop" className="block w-full h-full relative">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10" />
      
      {/* Image */}
      <img 
        src={img} 
        alt={title} 
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
      />
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-8 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-brand-gold text-xs uppercase tracking-widest mb-2 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              {subtitle}
            </p>
            <h3 className="text-2xl md:text-3xl font-serif text-white group-hover:text-brand-cream transition-colors">
              {title}
            </h3>
          </div>
          
          {/* Floating Icon */}
          <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 rotate-45 group-hover:rotate-0">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default Collections;