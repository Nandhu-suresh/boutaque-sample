import React from 'react';
import ProductCard from './ProductCard';

// Mock Data - In real app, this comes from backend
const products = [
  { id: 1, name: "The Royal White Gown", price: 45000, image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=800&auto=format&fit=crop" },
  { id: 2, name: "Burgundy Silk Saree", price: 22000, image: "https://images.unsplash.com/photo-1610189012906-47833d263944?q=80&w=800&auto=format&fit=crop" },
  { id: 3, name: "Lace Baptism Robe", price: 8500, image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop" },
  { id: 4, name: "Golden Thread Lehenga", price: 38000, image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800&auto=format&fit=crop" },
];

const StoreSection = () => {
  return (
    <section className="py-24 px-6 bg-white" id="shop">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-brand-primary text-xs uppercase tracking-[0.2em] block mb-2">Exclusive</span>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-dark">The Masterpiece Collection</h2>
          </div>
          <button className="hidden md:block text-sm border-b border-brand-dark pb-1 hover:text-brand-primary hover:border-brand-primary transition-all">
            View All Products
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreSection;