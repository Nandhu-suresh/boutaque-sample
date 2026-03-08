import React, { useState } from 'react';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

// High-Quality Product Data
const allProducts = [
  { 
    id: 1, 
    name: "Midnight Black Designer Gown", 
    price: 12500, 
    category: "Gowns",
    image: "https://us.anitadongre.com/dw/image/v2/BGCX_PRD/on/demandware.static/-/Sites-masterCatalog_AD_India/default/dw661591b3/images/hires/F25/Women/S26P9_Black_1.jpg?sw=850&sh=1275&sm=fit&strip=false",
    discount: 10
  },
  { 
    id: 2, 
    name: "Royal Blue Silk Saree", 
    price: 4890, 
    category: "Sarees",
    image: "https://i.pinimg.com/236x/bd/2a/5c/bd2a5cfa1b9903e890289fc199af30bf.jpg",
    discount: null
  },
  { 
    id: 3, 
    name: "Fairytale Signature Gown", 
    price: 45000, 
    category: "Gowns",
    image: "https://www.teutamatoshi.com/cdn/shop/files/WhatsAppImage2023-05-29at11.11.15.jpg?v=1685351564",
    discount: null
  },
  { 
    id: 4, 
    name: "Vibrant Pink Party Wear", 
    price: 18500, 
    category: "Party Wear",
    image: "https://www.villoni.com/cdn/shop/files/Villoni-Boutique-W5377-PINK-7794.webp?v=1764094961&width=1500",
    discount: 20
  },
  { 
    id: 5, 
    name: "Silver Mist Christian Bridal", 
    price: 32000, 
    category: "Bridal",
    image: "https://studioelitechicago.com/cdn/shop/articles/NB-3678-Silver-Long-Formal-Dress-Stitched-Nakoosh-Shop-2751.jpg?v=1744456308",
    discount: null
  },
  { 
    id: 6, 
    name: "Custom Teal Designer Dress", 
    price: 8500, 
    category: "Custom",
    image: "https://5.imimg.com/data5/QE/CC/EH/SELLER-10038744/long-designer-dress.jpg",
    discount: null
  },
  { 
    id: 7, 
    name: "Cream Chiffon Embroided Gown", 
    price: 6500, 
    category: "Kids",
    image: "https://pictures.kartmax.in/cover/live/300x400/quality=6/sites/9s145MyZrWdIAwpU0JYS/product-images/cream_chiffon_embroidered_gown_for_girls_1761970857bg_2583_cream_as3514577.jpg",
    discount: 15
  },
  { 
    id: 8, 
    name: "Emerald Green Party Wear", 
    price: 3200, 
    category: "Salwar",
    image: "https://assets.ajio.com/medias/sys_master/root/20250526/gBii/6834528e7a6cd4182f4f42f6/-1117Wx1400H-701617396-green-MODEL5.jpg",
    discount: null
  },
  { 
    id: 9, 
    name: "Classic Maroon Salwar", 
    price: 2790, 
    category: "Salwar",
    image: "https://5.imimg.com/data5/ECOM/Default/2022/11/ZA/DN/OC/144140021/whatsappimage2021-09-01at21-37-18-500x500.jpg",
    discount: 5
  },
];

const Shop = () => {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 bg-white min-h-screen">
      
      {/* 1. Page Header (Centered & Clean) */}
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <span className="text-brand-primary text-xs uppercase tracking-[0.3em] font-bold block mb-3">
          Explore The Catalog
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-brand-dark mb-4">
          The Collection
        </h1>
        <p className="text-gray-500 font-light leading-relaxed">
          From the loom to your wardrobe. Discover handpicked sarees, bespoke bridal gowns, 
          and ready-to-wear ensembles crafted for the modern woman.
        </p>
      </div>

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative">
        
        {/* 2. Sidebar Filter (Sticky on Desktop) */}
        <aside className="hidden md:block col-span-1 h-fit sticky top-28">
           <FilterSidebar />
        </aside>

        {/* 3. Mobile Filter Toggle */}
        <div className="md:hidden mb-6 flex justify-between items-center border-b border-gray-100 pb-4 sticky top-20 bg-white z-30">
          <span className="uppercase tracking-widest text-xs font-bold text-gray-400">
            {allProducts.length} Items
          </span>
          <button 
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-brand-dark"
          >
            <SlidersHorizontal size={16} /> Filter
          </button>
        </div>
        
        {/* Mobile Sidebar Overlay (Simple Toggle Implementation) */}
        {isMobileFilterOpen && (
          <div className="md:hidden mb-8 bg-gray-50 p-4 rounded-sm">
            <FilterSidebar />
          </div>
        )}

        {/* 4. Product Grid Area */}
        <div className="col-span-1 md:col-span-3">
          
          {/* Sorting Bar */}
          <div className="hidden md:flex justify-between items-center mb-8 pb-4 border-b border-gray-100">
             <p className="text-sm text-gray-500">Showing <span className="font-bold text-brand-dark">{allProducts.length}</span> results</p>
             <div className="flex items-center gap-2 text-sm font-medium cursor-pointer group relative">
               <span>Sort by: Featured</span>
               <ChevronDown size={14} />
               
               {/* Dropdown (Visual only for prototype) */}
               <div className="absolute right-0 top-full mt-2 w-40 bg-white shadow-xl border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto z-20">
                 {['Newest', 'Price: Low to High', 'Price: High to Low'].map(opt => (
                   <div key={opt} className="px-4 py-3 hover:bg-gray-50 cursor-pointer">{opt}</div>
                 ))}
               </div>
             </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {allProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
          
          {/* Load More Button */}
          <div className="mt-20 text-center">
            <button className="border border-brand-dark text-brand-dark px-10 py-3 text-xs uppercase tracking-[0.2em] font-bold hover:bg-brand-dark hover:text-white transition-all duration-300">
              Load More Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;