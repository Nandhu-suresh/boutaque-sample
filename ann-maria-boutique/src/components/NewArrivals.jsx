import React from 'react';
import { Heart, ShoppingBag, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Updated with your stunning new images
const products = [
  { 
    id: 1, 
    name: "Midnight Black Designer Gown", 
    price: 12500, 
    image: "https://us.anitadongre.com/dw/image/v2/BGCX_PRD/on/demandware.static/-/Sites-masterCatalog_AD_India/default/dw661591b3/images/hires/F25/Women/S26P9_Black_1.jpg?sw=850&sh=1275&sm=fit&strip=false" 
  },
  { 
    id: 2, 
    name: "Royal Blue Silk Saree", 
    price: 4890, 
    image: "https://i.pinimg.com/236x/bd/2a/5c/bd2a5cfa1b9903e890289fc199af30bf.jpg" 
  },
  { 
    id: 3, 
    name: "Cream Chiffon Embroided Gown", 
    price: 6500, 
    image: "https://pictures.kartmax.in/cover/live/300x400/quality=6/sites/9s145MyZrWdIAwpU0JYS/product-images/cream_chiffon_embroidered_gown_for_girls_1761970857bg_2583_cream_as3514577.jpg" 
  },
  { 
    id: 4, 
    name: "Emerald Green Party Wear", 
    price: 3200, 
    image: "https://assets.ajio.com/medias/sys_master/root/20250526/gBii/6834528e7a6cd4182f4f42f6/-1117Wx1400H-701617396-green-MODEL5.jpg" 
  },
  { 
    id: 5, 
    name: "Classic Maroon Salwar", 
    price: 2790, 
    image: "https://5.imimg.com/data5/ECOM/Default/2022/11/ZA/DN/OC/144140021/whatsappimage2021-09-01at21-37-18-500x500.jpg" 
  },
];

const NewArrivals = () => {
  return (
    <section className="py-24 px-4 bg-white border-t border-gray-50">
      <div className="max-w-[1600px] mx-auto text-center">
        
        {/* 1. Header & Description */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-3xl mx-auto"
        >
          <span className="text-brand-primary text-xs uppercase tracking-[0.3em] font-bold block mb-4">Fresh from Studio</span>
          <h2 className="text-4xl md:text-6xl font-serif text-brand-dark mb-6">New Arrivals</h2>
          <p className="text-gray-500 leading-relaxed font-sans text-sm md:text-lg font-light">
            Discover the season's most coveted styles. From intricate hand-embroidery to fluid silhouettes, 
            our latest collection is designed to make every moment unforgettable.
          </p>
        </motion.div>

        {/* 2. The Stunning 5-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8 mb-16">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative aspect-[3/4.5] overflow-hidden mb-5 bg-gray-100 rounded-sm">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Quick Action Button (Appears on Hover) */}
                <div className="absolute inset-x-4 bottom-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <button className="w-full bg-white/95 backdrop-blur-sm text-brand-dark py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-dark hover:text-white transition-colors shadow-lg flex items-center justify-center gap-2">
                    <Eye size={14} /> Quick View
                  </button>
                </div>
              </div>

              {/* Minimal Text Details */}
              <div className="space-y-1.5 text-center">
                <h3 className="text-sm md:text-base font-serif text-brand-dark group-hover:text-brand-primary transition-colors truncate px-2">
                  {product.name}
                </h3>
                <p className="text-sm font-medium text-gray-500">₹{product.price.toLocaleString()}</p>
                
                {/* Icons Row - Reveals on Hover */}
                <div className="flex justify-center items-center gap-4 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <button className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-red-500 transition-colors">
                    <Heart size={18} />
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-brand-primary transition-colors">
                    <ShoppingBag size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3. The "Explore All" Button */}
        <Link 
          to="/shop" 
          className="group inline-flex items-center gap-3 bg-brand-dark text-white px-10 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-primary transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
        >
          Explore Collection <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
};

export default NewArrivals;