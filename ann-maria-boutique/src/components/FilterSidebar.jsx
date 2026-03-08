import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Check } from 'lucide-react';

const FilterSection = ({ title, children, isOpenDefault = true }) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);
  return (
    <div className="border-b border-gray-100 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex justify-between items-center w-full mb-4 group"
      >
        <span className="font-serif text-brand-dark text-lg group-hover:text-brand-primary transition-colors">{title}</span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {isOpen && <div className="space-y-3 animate-fade-in-up">{children}</div>}
    </div>
  );
};

const Checkbox = ({ label }) => (
  <label className="flex items-center space-x-3 cursor-pointer group">
    <div className="relative w-5 h-5 border border-gray-300 rounded-sm group-hover:border-brand-primary transition-colors flex items-center justify-center">
      <input type="checkbox" className="peer appearance-none w-full h-full absolute inset-0 cursor-pointer" />
      <Check size={12} className="text-brand-primary opacity-0 peer-checked:opacity-100 transition-opacity" />
    </div>
    <span className="text-gray-600 font-sans text-sm group-hover:text-brand-dark transition-colors">{label}</span>
  </label>
);

const FilterSidebar = () => {
  const [price, setPrice] = useState(25000);

  return (
    <div className="w-full bg-white/50 backdrop-blur-xl border border-white/20 rounded-xl p-6 shadow-sm sticky top-24">
      <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 text-brand-primary">Refine Selection</h3>
      
      {/* Availability Filter (Like Screenshot) */}
      <FilterSection title="Availability">
        <Checkbox label="In Stock (45)" />
        <Checkbox label="Pre-Order (12)" />
      </FilterSection>

      {/* Price Filter (Slider) */}
      <FilterSection title="Price Range">
        <div className="px-2">
          <input 
            type="range" 
            min="0" 
            max="50000" 
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
          <div className="flex justify-between text-xs font-sans text-gray-500 mt-3 font-medium">
            <span>₹0</span>
            <span className="text-brand-primary">₹{parseInt(price).toLocaleString()}</span>
            <span>₹50,000+</span>
          </div>
        </div>
      </FilterSection>

      {/* Categories */}
      <FilterSection title="Category" isOpenDefault={false}>
        {['Christian Bridal', 'Sarees', 'Salwar Suits', 'Gowns', 'Jewellery'].map((item) => (
          <Checkbox key={item} label={item} />
        ))}
      </FilterSection>
    </div>
  );
};

export default FilterSidebar;